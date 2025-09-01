package io.nelil.sidating_app_be.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(HelloWorldController.class)
class HelloWorldControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void root_shouldReturnHelloView_withDefaultMessage() throws Exception {
        mockMvc.perform(get("/"))
               .andExpect(status().isOk())
               .andExpect(view().name("hello"))
               .andExpect(model().attribute("title", "Spring Boot MVC Introduction"))
               .andExpect(model().attribute("message", "Hello World from Spring Boot MVC!"));
    }

    @Test
    void pathParam_shouldReturnHelloView_withPersonalizedMessage() throws Exception {
        mockMvc.perform(get("/Nelil"))
               .andExpect(status().isOk())
               .andExpect(view().name("hello"))
               .andExpect(model().attribute("title", "Spring Boot MVC Introduction"))
               .andExpect(model().attribute("message", "Hello Nelil! Welcome to Spring Boot MVC!"));
    }
}
