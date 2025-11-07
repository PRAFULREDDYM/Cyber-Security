#!/usr/bin/env python3
"""
Unit tests for cryptographically secure password generator

Run with: pytest test_pwgen.py -v
"""

import pytest
import string
from pwgen import generate_password, calculate_entropy


class TestPasswordGeneration:
    """Test password generation functionality"""
    
    def test_default_generation(self):
        """Test password generation with defaults"""
        pwd = generate_password()
        assert len(pwd) == 24
        assert isinstance(pwd, str)
    
    def test_custom_length(self):
        """Test various password lengths"""
        for length in [12, 16, 20, 24, 28, 32]:
            pwd = generate_password(length=length)
            assert len(pwd) == length
    
    def test_lowercase_only(self):
        """Test password with only lowercase"""
        pwd = generate_password(
            length=20,
            use_lower=True,
            use_upper=False,
            use_digits=False,
            use_symbols=False,
            exclude_lookalikes=False
        )
        assert len(pwd) == 20
        assert all(c in string.ascii_lowercase for c in pwd)
    
    def test_uppercase_only(self):
        """Test password with only uppercase"""
        pwd = generate_password(
            length=20,
            use_lower=False,
            use_upper=True,
            use_digits=False,
            use_symbols=False,
            exclude_lookalikes=False
        )
        assert len(pwd) == 20
        assert all(c in string.ascii_uppercase for c in pwd)
    
    def test_digits_only(self):
        """Test password with only digits"""
        pwd = generate_password(
            length=20,
            use_lower=False,
            use_upper=False,
            use_digits=True,
            use_symbols=False,
            exclude_lookalikes=False
        )
        assert len(pwd) == 20
        assert all(c in string.digits for c in pwd)
    
    def test_symbols_only(self):
        """Test password with only symbols"""
        symbols = "!@#$%^&*()"
        pwd = generate_password(
            length=20,
            use_lower=False,
            use_upper=False,
            use_digits=False,
            use_symbols=True,
            custom_symbols=symbols,
            exclude_lookalikes=False
        )
        assert len(pwd) == 20
        assert all(c in symbols for c in pwd)


class TestRequireEach:
    """Test require_each functionality"""
    
    def test_require_each_all_classes(self):
        """Test that all character classes are present when required"""
        pwd = generate_password(
            length=24,
            use_lower=True,
            use_upper=True,
            use_digits=True,
            use_symbols=True,
            require_each=True,
            exclude_lookalikes=False
        )
        
        has_lower = any(c in string.ascii_lowercase for c in pwd)
        has_upper = any(c in string.ascii_uppercase for c in pwd)
        has_digit = any(c in string.digits for c in pwd)
        has_symbol = any(not c.isalnum() for c in pwd)
        
        assert has_lower, "Missing lowercase character"
        assert has_upper, "Missing uppercase character"
        assert has_digit, "Missing digit"
        assert has_symbol, "Missing symbol"
    
    def test_require_each_three_classes(self):
        """Test require_each with three classes"""
        pwd = generate_password(
            length=20,
            use_lower=True,
            use_upper=True,
            use_digits=True,
            use_symbols=False,
            require_each=True,
            exclude_lookalikes=False
        )
        
        has_lower = any(c in string.ascii_lowercase for c in pwd)
        has_upper = any(c in string.ascii_uppercase for c in pwd)
        has_digit = any(c in string.digits for c in pwd)
        
        assert has_lower
        assert has_upper
        assert has_digit
    
    def test_require_each_min_length(self):
        """Test that require_each enforces minimum length"""
        # Should work: 4 classes, length 4
        pwd = generate_password(
            length=4,
            use_lower=True,
            use_upper=True,
            use_digits=True,
            use_symbols=True,
            require_each=True,
            exclude_lookalikes=False
        )
        assert len(pwd) == 4
        
        # Should fail: 4 classes, length 3
        with pytest.raises(ValueError, match="must be >= number of enabled classes"):
            generate_password(
                length=3,
                use_lower=True,
                use_upper=True,
                use_digits=True,
                use_symbols=True,
                require_each=True
            )


class TestLookalikeExclusion:
    """Test lookalike character exclusion"""
    
    def test_exclude_lookalikes_default(self):
        """Test that lookalikes are excluded by default"""
        lookalikes = "0Oo1lIi|'\"\\~`"
        
        # Generate many passwords to increase chance of catching lookalikes
        for _ in range(50):
            pwd = generate_password(length=24, exclude_lookalikes=True)
            for char in pwd:
                assert char not in lookalikes, f"Found lookalike char: {char}"
    
    def test_allow_lookalikes(self):
        """Test that lookalikes can be allowed"""
        # With lookalikes disabled, should be able to use them
        pwd = generate_password(
            length=100,
            use_lower=True,
            use_upper=False,
            use_digits=True,
            use_symbols=False,
            exclude_lookalikes=False
        )
        
        # With 100 chars, very likely to have 0 or 1 or l
        # Just verify it doesn't error
        assert len(pwd) == 100
    
    def test_exclude_lookalikes_uppercase(self):
        """Test lookalike exclusion for uppercase"""
        for _ in range(30):
            pwd = generate_password(
                length=20,
                use_lower=False,
                use_upper=True,
                use_digits=False,
                use_symbols=False,
                exclude_lookalikes=True
            )
            assert 'O' not in pwd
            assert 'I' not in pwd
    
    def test_exclude_lookalikes_digits(self):
        """Test lookalike exclusion for digits"""
        for _ in range(30):
            pwd = generate_password(
                length=20,
                use_lower=False,
                use_upper=False,
                use_digits=True,
                use_symbols=False,
                exclude_lookalikes=True
            )
            assert '0' not in pwd
            assert '1' not in pwd


class TestBlocklist:
    """Test password blocklist functionality"""
    
    def test_blocklist_rejection(self):
        """Test that blocklisted passwords are not generated"""
        # This is hard to test deterministically, but we can verify
        # the function respects the blocklist parameter
        blocklist = ["aaaa", "bbbb", "cccc"]
        
        # Generate password that's unlikely to be in blocklist
        pwd = generate_password(
            length=24,
            blocklist=blocklist
        )
        
        assert pwd not in blocklist
    
    def test_blocklist_empty(self):
        """Test with empty blocklist"""
        pwd = generate_password(length=20, blocklist=[])
        assert len(pwd) == 20
    
    def test_blocklist_none(self):
        """Test with None blocklist"""
        pwd = generate_password(length=20, blocklist=None)
        assert len(pwd) == 20


class TestValidation:
    """Test input validation"""
    
    def test_no_classes_enabled(self):
        """Test error when no character classes enabled"""
        with pytest.raises(ValueError, match="At least one character class"):
            generate_password(
                use_lower=False,
                use_upper=False,
                use_digits=False,
                use_symbols=False
            )
    
    def test_length_too_small_for_require_each(self):
        """Test error when length < required classes"""
        with pytest.raises(ValueError, match="must be >= number of enabled classes"):
            generate_password(
                length=2,
                use_lower=True,
                use_upper=True,
                use_digits=True,
                use_symbols=True,
                require_each=True
            )
    
    def test_negative_length(self):
        """Test error with negative length"""
        with pytest.raises(ValueError, match="must be at least 1"):
            generate_password(length=0)
    
    def test_custom_symbols(self):
        """Test custom symbol set"""
        custom = "@#$"
        pwd = generate_password(
            length=20,
            use_lower=False,
            use_upper=False,
            use_digits=False,
            use_symbols=True,
            custom_symbols=custom,
            exclude_lookalikes=False
        )
        assert all(c in custom for c in pwd)


class TestRandomness:
    """Test randomness properties"""
    
    def test_passwords_are_unique(self):
        """Test that multiple generations produce unique passwords"""
        passwords = set()
        count = 100
        
        for _ in range(count):
            pwd = generate_password(length=24)
            passwords.add(pwd)
        
        # All 100 passwords should be unique
        assert len(passwords) == count
    
    def test_character_distribution(self):
        """Test that character distribution is reasonably uniform"""
        # Generate long password to check distribution
        pwd = generate_password(length=1000, exclude_lookalikes=False)
        
        # Count character types
        lower_count = sum(1 for c in pwd if c.islower())
        upper_count = sum(1 for c in pwd if c.isupper())
        digit_count = sum(1 for c in pwd if c.isdigit())
        symbol_count = sum(1 for c in pwd if not c.isalnum())
        
        # With 1000 chars and 4 classes, expect rough balance
        # Allow wide tolerance (5-50% per class) for true randomness
        assert 50 <= lower_count <= 500
        assert 50 <= upper_count <= 500
        assert 20 <= digit_count <= 350
        assert 20 <= symbol_count <= 400


class TestEntropy:
    """Test entropy calculations"""
    
    def test_entropy_calculation(self):
        """Test entropy calculation"""
        pwd = "abcd1234"  # 8 chars, lowercase + digits
        entropy = calculate_entropy(pwd)
        
        # Charset: 26 (lowercase) + 10 (digits) = 36
        # Entropy = 8 * log2(36) ≈ 8 * 5.17 ≈ 41.4 bits
        assert 40 <= entropy <= 43
    
    def test_entropy_all_classes(self):
        """Test entropy with all character classes"""
        pwd = "Abc123!@#"  # All classes
        entropy = calculate_entropy(pwd)
        
        # Charset: 26+26+10+32 = 94
        # Entropy = 9 * log2(94) ≈ 9 * 6.55 ≈ 59 bits
        assert 55 <= entropy <= 65
    
    def test_entropy_increases_with_length(self):
        """Test that entropy increases with password length"""
        pwd1 = generate_password(length=12)
        pwd2 = generate_password(length=24)
        
        entropy1 = calculate_entropy(pwd1)
        entropy2 = calculate_entropy(pwd2)
        
        assert entropy2 > entropy1


class TestEdgeCases:
    """Test edge cases"""
    
    def test_minimum_length(self):
        """Test minimum password length"""
        pwd = generate_password(length=1, require_each=False)
        assert len(pwd) == 1
    
    def test_very_long_password(self):
        """Test very long password generation"""
        pwd = generate_password(length=128)
        assert len(pwd) == 128
    
    def test_require_each_false(self):
        """Test require_each=False allows missing classes"""
        # With require_each=False and only one char, 
        # might not have all classes
        pwd = generate_password(
            length=4,
            use_lower=True,
            use_upper=True,
            use_digits=True,
            use_symbols=True,
            require_each=False
        )
        assert len(pwd) == 4
        # Don't check for all classes since require_each=False


if __name__ == '__main__':
    pytest.main([__file__, '-v'])

