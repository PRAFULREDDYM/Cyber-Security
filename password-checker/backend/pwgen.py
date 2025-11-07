#!/usr/bin/env python3
"""
Cryptographically Secure Password Generator

Uses Python's secrets module for true cryptographic randomness.
NO words, NO patterns, PURE random character chaos.

Security Features:
- Uses secrets (hardware entropy from OS)
- Uniform distribution (no modulo bias)
- Configurable character classes
- Lookalike exclusion (0/O, 1/l/I, etc.)
- Blocklist support
- Guaranteed character class representation

Examples:
    >>> generate_password(length=24)
    'k7#}@9TqPx2Zn#mW5vB$8sL'
    
    >>> generate_password(length=20, use_symbols=False)
    'k7T9PxZn2mW5vB8sLqYh'
"""

import secrets
import string
from typing import Optional


def generate_password(
    length: int = 24,
    use_lower: bool = True,
    use_upper: bool = True,
    use_digits: bool = True,
    use_symbols: bool = True,
    exclude_lookalikes: bool = True,
    require_each: bool = True,
    custom_symbols: str = "!@#$%^&*()-_=+[]{};:,.?/|\\~",
    blocklist: Optional[list[str]] = None,
    max_attempts: int = 1000
) -> str:
    """
    Generate a cryptographically secure random password.
    
    Args:
        length: Password length (must be >= number of enabled classes if require_each=True)
        use_lower: Include lowercase letters (a-z)
        use_upper: Include uppercase letters (A-Z)
        use_digits: Include digits (0-9)
        use_symbols: Include special characters
        exclude_lookalikes: Remove ambiguous chars (0/O, 1/l/I, etc.)
        require_each: Guarantee at least one char from each enabled class
        custom_symbols: Custom symbol set (default: !@#$%^&*()-_=+[]{};:,.?/|\\~)
        blocklist: List of forbidden passwords
        max_attempts: Maximum generation attempts before giving up
        
    Returns:
        Cryptographically secure random password string
        
    Raises:
        ValueError: If configuration is invalid
        RuntimeError: If unable to generate valid password after max_attempts
        
    Security Notes:
        - Uses secrets module (cryptographically secure RNG)
        - Uniform distribution via secrets.choice() (no modulo bias)
        - No predictable patterns or word formation
        - Hardware entropy from OS (/dev/urandom, CryptGenRandom, etc.)
        
    Examples:
        >>> pwd = generate_password(length=28)
        >>> len(pwd)
        28
        >>> pwd = generate_password(length=20, use_symbols=False)
        >>> any(c in "!@#$%^&*()" for c in pwd)
        False
    """
    
    # Validation
    if length < 1:
        raise ValueError("Password length must be at least 1")
    
    if not any([use_lower, use_upper, use_digits, use_symbols]):
        raise ValueError("At least one character class must be enabled")
    
    enabled_classes = sum([use_lower, use_upper, use_digits, use_symbols])
    if require_each and length < enabled_classes:
        raise ValueError(
            f"Password length ({length}) must be >= number of enabled classes ({enabled_classes})"
        )
    
    # Build character alphabet
    alphabet = ""
    class_chars = {}
    
    # Lookalike characters to exclude
    lookalikes = "0Oo1lIi|'\"\\~`"
    
    if use_lower:
        chars = string.ascii_lowercase
        if exclude_lookalikes:
            chars = "".join(c for c in chars if c not in lookalikes)
        alphabet += chars
        class_chars['lower'] = chars
    
    if use_upper:
        chars = string.ascii_uppercase
        if exclude_lookalikes:
            chars = "".join(c for c in chars if c not in lookalikes)
        alphabet += chars
        class_chars['upper'] = chars
    
    if use_digits:
        chars = string.digits
        if exclude_lookalikes:
            chars = "".join(c for c in chars if c not in lookalikes)
        alphabet += chars
        class_chars['digits'] = chars
    
    if use_symbols:
        chars = custom_symbols
        if exclude_lookalikes:
            chars = "".join(c for c in chars if c not in lookalikes)
        alphabet += chars
        class_chars['symbols'] = chars
    
    if not alphabet:
        raise ValueError("No characters available after applying filters")
    
    # Ensure blocklist is a set for O(1) lookup
    if blocklist is None:
        blocklist = set()
    else:
        blocklist = set(blocklist)
    
    # Generate password
    for attempt in range(max_attempts):
        password_chars = []
        
        if require_each:
            # Add one character from each enabled class
            for class_name, chars in class_chars.items():
                if chars:
                    password_chars.append(secrets.choice(chars))
            
            # Fill remaining with random chars from full alphabet
            remaining = length - len(password_chars)
            for _ in range(remaining):
                password_chars.append(secrets.choice(alphabet))
        else:
            # All characters from full alphabet
            for _ in range(length):
                password_chars.append(secrets.choice(alphabet))
        
        # Cryptographically secure shuffle using secrets
        # Fisher-Yates shuffle with secrets.randbelow() for uniform distribution
        for i in range(len(password_chars) - 1, 0, -1):
            j = secrets.randbelow(i + 1)
            password_chars[i], password_chars[j] = password_chars[j], password_chars[i]
        
        password = ''.join(password_chars)
        
        # Check blocklist
        if password not in blocklist:
            return password
    
    raise RuntimeError(f"Failed to generate valid password after {max_attempts} attempts")


def calculate_entropy(password: str) -> float:
    """
    Calculate password entropy in bits.
    
    Args:
        password: Password string
        
    Returns:
        Entropy in bits
    """
    import math
    
    # Determine character classes used
    charset_size = 0
    if any(c.islower() for c in password):
        charset_size += 26
    if any(c.isupper() for c in password):
        charset_size += 26
    if any(c.isdigit() for c in password):
        charset_size += 10
    if any(not c.isalnum() for c in password):
        charset_size += 32  # Approximate special chars
    
    # Entropy = log2(charset_size^length)
    return len(password) * math.log2(charset_size) if charset_size > 0 else 0


def main():
    """CLI interface for password generator"""
    import argparse
    
    parser = argparse.ArgumentParser(
        description='Cryptographically secure password generator (NO words, PURE random)',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  %(prog)s --len 28
  %(prog)s --len 20 --no-symbols
  %(prog)s --len 24 --no-lookalikes
  %(prog)s --len 32 --custom-symbols "!@#$"

Security:
  Uses Python secrets module (cryptographic randomness)
  NO word patterns, NO predictable sequences
  Pure character chaos for maximum security
        """
    )
    
    parser.add_argument('--len', '--length', type=int, default=24,
                        help='Password length (default: 24)')
    parser.add_argument('--no-lower', action='store_true',
                        help='Exclude lowercase letters')
    parser.add_argument('--no-upper', action='store_true',
                        help='Exclude uppercase letters')
    parser.add_argument('--no-digits', action='store_true',
                        help='Exclude digits')
    parser.add_argument('--no-symbols', action='store_true',
                        help='Exclude special characters')
    parser.add_argument('--no-lookalikes', dest='exclude_lookalikes', 
                        action='store_true', default=True,
                        help='Exclude lookalike chars (0/O, 1/l/I, etc.) [DEFAULT]')
    parser.add_argument('--allow-lookalikes', dest='exclude_lookalikes',
                        action='store_false',
                        help='Allow lookalike characters')
    parser.add_argument('--no-require-each', dest='require_each',
                        action='store_false', default=True,
                        help='Don\'t require char from each class')
    parser.add_argument('--custom-symbols', type=str,
                        default="!@#$%^&*()-_=+[]{};:,.?/|\\~",
                        help='Custom symbol set')
    parser.add_argument('--count', type=int, default=1,
                        help='Number of passwords to generate')
    parser.add_argument('--show-entropy', action='store_true',
                        help='Show password entropy')
    
    args = parser.parse_args()
    
    try:
        for _ in range(args.count):
            password = generate_password(
                length=args.len,
                use_lower=not args.no_lower,
                use_upper=not args.no_upper,
                use_digits=not args.no_digits,
                use_symbols=not args.no_symbols,
                exclude_lookalikes=args.exclude_lookalikes,
                require_each=args.require_each,
                custom_symbols=args.custom_symbols
            )
            
            if args.show_entropy:
                entropy = calculate_entropy(password)
                print(f"{password} (entropy: {entropy:.1f} bits)")
            else:
                print(password)
                
    except (ValueError, RuntimeError) as e:
        print(f"Error: {e}")
        return 1
    
    return 0


if __name__ == '__main__':
    import sys
    sys.exit(main())

