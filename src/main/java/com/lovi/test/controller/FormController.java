package com.lovi.test.controller;

import com.lovi.test.dto.ContactForm;
import com.lovi.test.model.ContactMessage;
import com.lovi.test.repository.ContactMessageRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Controller
public class FormController {

    private final ContactMessageRepository repository;

    public FormController(ContactMessageRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/contact")
    public String contactForm(Model model) {
        model.addAttribute("contactForm", new ContactForm());
        return "form";
    }

    @PostMapping("/contact")
    public String submitForm(@ModelAttribute("contactForm") ContactForm form, BindingResult bindingResult, Model model) {
        // Manual validation to avoid editor unresolved jakarta.validation symbols
        Map<String, String> errors = new HashMap<>();
        if (form.getName() == null || form.getName().trim().isEmpty()) {
            errors.put("name", "姓名不能为空");
        } else if (form.getName().length() > 100) {
            errors.put("name", "姓名不能超过100个字符");
        }
        if (form.getEmail() == null || form.getEmail().trim().isEmpty()) {
            errors.put("email", "邮箱不能为空");
        } else if (!form.getEmail().matches("^[\\w.%+-]+@[\\w.-]+\\.[A-Za-z]{2,6}$")) {
            errors.put("email", "邮箱格式不正确");
        }
        if (form.getMessage() != null && form.getMessage().length() > 500) {
            errors.put("message", "消息不能超过500个字符");
        }
        if (!errors.isEmpty()) {
            model.addAttribute("errors", errors);
            return "form";
        }

        // 保存到 MongoDB
        ContactMessage message = new ContactMessage(form.getName(), form.getEmail(), form.getMessage(), Instant.now());
        ContactMessage saved = repository.save(message);

        model.addAttribute("name", saved.getName());
        model.addAttribute("email", saved.getEmail());
        model.addAttribute("message", saved.getMessage());
        model.addAttribute("savedId", saved.getId());
        model.addAttribute("savedAt", saved.getCreatedAt());
        return "result";
    }
}
