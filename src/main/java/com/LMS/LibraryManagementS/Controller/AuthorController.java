package com.LMS.LibraryManagementS.Controller;

import com.LMS.LibraryManagementS.Entity.Author;
import com.LMS.LibraryManagementS.Service.AuthorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("authors")
public class AuthorController {
    @Autowired
    AuthorService authorService;

    @GetMapping("get")
    public ResponseEntity<List<Author>> getAllAuthor(){
        List<Author> authors=authorService.getAllAuthor();
        return new ResponseEntity<>(authors,HttpStatus.OK);
    }

    @GetMapping("get/{id}")
        public ResponseEntity<Author> getAuthor(@PathVariable int id){
           Author author=authorService.getAuthorById(id);
           if(author==null)
               return ResponseEntity.notFound().build();
           return new ResponseEntity<>(author, HttpStatus.OK);
        }

    @PostMapping("add")
    public ResponseEntity<Author> saveAuthor(@RequestBody Author author){
        Author createAuthor=authorService.saveOrUpdate(author);
        return new ResponseEntity<>(createAuthor,HttpStatus.CREATED);
    }

    @PutMapping("put/{id}")
    public ResponseEntity<Author> updateAuthor(@PathVariable int id,@RequestBody Author author){
        Author existAuthor=authorService.getAuthorById(id);
        if(existAuthor==null)
            return ResponseEntity.notFound().build();
        author.setId(id);
        authorService.saveOrUpdate(author);
        return new ResponseEntity<>(author,HttpStatus.OK);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<Void> deleteAuthor(@PathVariable int id){
        Author author=authorService.getAuthorById(id);
        if(author==null)
            return ResponseEntity.notFound().build();
        authorService.deleteAuthorById(id);
        return ResponseEntity.noContent().build();
    }

}
