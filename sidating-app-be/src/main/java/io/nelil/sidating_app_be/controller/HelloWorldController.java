package io.nelil.sidating_app_be.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@Controller
public class HelloWorldController {
     // http://localhost:8080/
    @GetMapping("/")
    public String helloWorld(Model model) {
        model.addAttribute("message", "Hello World from Spring Boot MVC!");
        model.addAttribute("title", "Spring Boot MVC Introduction");
        return "hello"; // render templates/hello.html
    }
    @GetMapping("/{name}")
    public String helloWithPathParam(@PathVariable String name, Model model) {
    model.addAttribute("title", "Spring Boot MVC Introduction");
    model.addAttribute("message", "Hello " + name + "! Welcome to Spring Boot MVC!");
    return "hello"; // pakai view yang sama
    }

}
