package com.LMS.LibraryManagementS.Controller;

import com.LMS.LibraryManagementS.Entity.Author;
import com.LMS.LibraryManagementS.Entity.Book;
import com.LMS.LibraryManagementS.Entity.Category;
import com.LMS.LibraryManagementS.Entity.Publisher;
import com.LMS.LibraryManagementS.Service.AuthorService;
import com.LMS.LibraryManagementS.Service.BookService;
import com.LMS.LibraryManagementS.Service.CategoryService;
import com.LMS.LibraryManagementS.Service.PublisherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("books")
public class BookController {

    @Autowired
    BookService bookService;

    @Autowired
    AuthorService authorService;

    @Autowired
    CategoryService categoryService;

    @Autowired
    PublisherService publisherService;


    @GetMapping("get")
    public ResponseEntity<List<Book>> getAllBook(){
        List<Book> books=bookService.getAllBook();
        return new ResponseEntity<>(books,HttpStatus.OK);
    }

    @GetMapping("get/{id}")
    public ResponseEntity<Book> getBook(@PathVariable int id){
        Book book=bookService.getBookById(id);
        if(book==null)
            return ResponseEntity.notFound().build();
        return new ResponseEntity<>(book,HttpStatus.OK);
    }

    @PostMapping("add")
    public ResponseEntity<Book> saveBook(@RequestBody Book book){
        List<Author> authors=new ArrayList<Author>();
        for(Author author:book.getAuthors()) {
            Author founderauthor = authorService.getAuthorById(author.getId());
            if(founderauthor==null)
                return ResponseEntity.notFound().build();
            authors.add(founderauthor);
        }
        book.setAuthors(authors);

        List<Category> categories=new ArrayList<Category>();
        for(Category category:book.getCategories()) {
            Category foundercategory =categoryService.getCategoryById(category.getId());
            if(foundercategory==null)
                return ResponseEntity.notFound().build();
            categories.add(foundercategory);
        }
        book.setCategories(categories);

        List<Publisher> publishers=new ArrayList<Publisher>();
        for(Publisher publisher:book.getPublishers()) {
            Publisher founderpublisher =publisherService.getPublisherById(publisher.getId());
            if(founderpublisher==null)
                return ResponseEntity.notFound().build();
            publishers.add(founderpublisher);
        }
        book.setPublishers(publishers);

        Book createBook=bookService.saveOrUpdate(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(createBook);
    }

    @PutMapping("put/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable int id,@RequestBody Book book){
        Book existBook=bookService.getBookById(id);
        if(existBook==null)
            return ResponseEntity.notFound().build();
        book.setId(id);
        bookService.saveOrUpdate(book);
        return new ResponseEntity<>(book,HttpStatus.OK);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable int id){
        Book book=bookService.getBookById(id);
        if(book==null)
            return ResponseEntity.notFound().build();
        bookService.deleteBookById(id);
        return ResponseEntity.noContent().build();
    }

}
