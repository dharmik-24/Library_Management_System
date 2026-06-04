package com.LMS.LibraryManagementS.Controller;

import com.LMS.LibraryManagementS.Entity.Author;
import com.LMS.LibraryManagementS.Entity.Book;
import com.LMS.LibraryManagementS.Entity.User;
import com.LMS.LibraryManagementS.Service.BookService;
import com.LMS.LibraryManagementS.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("users")
public class UserController {
    @Autowired
    UserService userService;
    @Autowired
    BookService bookService;

    @GetMapping("get")
    public ResponseEntity<List<User>> getAllUser(){
        List<User> users=userService.getAllUser();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    @GetMapping("get/{id}")
    public ResponseEntity<User> getUser(@PathVariable int id){
        User user=userService.getUserById(id);
        if(user==null)
            return ResponseEntity.notFound().build();
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @PostMapping("add")
    public ResponseEntity<User> saveUser(@RequestBody User user){
        List<Book> books=new ArrayList<Book>();
        for(Book book:user.getBooks()) {
            Book founderbook = bookService.getBookById(book.getId());
            if(founderbook==null)
                return ResponseEntity.notFound().build();
            books.add(founderbook);
        }
        user.setBooks(books);


        User createUser=userService.saveOrUpdate(user);
        return new ResponseEntity<>(createUser,HttpStatus.CREATED);
    }

    @PutMapping("put/{id}")
    public ResponseEntity<User> updateUser(@PathVariable int id,@RequestBody User user){
        User existUser=userService.getUserById(id);
        if(existUser==null)
            return ResponseEntity.notFound().build();
        user.setId(id);
        userService.saveOrUpdate(user);
        return new ResponseEntity<>(user,HttpStatus.OK);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<Void> deleteAuthor(@PathVariable int id){
        User user=userService.getUserById(id);
        if(user==null)
            return ResponseEntity.notFound().build();
        userService.deleteUserById(id);
        return ResponseEntity.noContent().build();
    }


}
