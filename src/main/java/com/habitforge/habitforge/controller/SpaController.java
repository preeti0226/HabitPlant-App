package com.habitforge.habitforge.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Forwards React Router client-side routes to the SPA entrypoint (index.html).
 */
@Controller
public class SpaController {

    @GetMapping({"/login", "/register", "/dashboard", "/login.html", "/register.html", "/dashboard.html"})
    public String forwardSpaRoutes() {
        return "forward:/index.html";
    }
}
