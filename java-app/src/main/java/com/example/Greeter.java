package com.example;

public class Greeter {
    public String greet(String name) {
        if (name == null || name.isBlank()) {
            return "Hello, Stranger!";
        }
        return "Hello, " + name.trim() + "!";
    }

    public boolean isPalindrome(String s) {
        if (s == null) return false;
        String clean = s.replaceAll("[^A-Za-z0-9]", "").toLowerCase();
        return new StringBuilder(clean).reverse().toString().equals(clean);
    }
}
