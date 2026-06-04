package com.LMS.LibraryManagementS.Controller;

import com.LMS.LibraryManagementS.Service.BookService;
import com.LMS.LibraryManagementS.Service.AuthorService;
import com.LMS.LibraryManagementS.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    @Autowired
    private BookService bookService;

    @Autowired
    private AuthorService authorService;

    @Autowired
    private UserService userService;

    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalBooks", bookService.count());
        stats.put("totalAuthors", authorService.count());
        stats.put("totalUsers", userService.count());
        return stats;
    }
} 