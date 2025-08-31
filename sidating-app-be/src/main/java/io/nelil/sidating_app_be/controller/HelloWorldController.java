package io.nelil.sidating_app_be.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HelloWorldController {

    @GetMapping("/")
    public String helloWorld(Model model) {
        model.addAttribute("message", "Hello World from Spring Boot MVC!");
        model.addAttribute("title", "Spring Boot MVC Introduction");
        return "hello";
    }
}
