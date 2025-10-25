package com.lovi.test.dto;

public class ContactForm {

    // Validation is performed manually in the controller to avoid compile-time dependency on jakarta.validation in the editor
    private String name;

    private String email;

    private String message;

    // getters and setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
