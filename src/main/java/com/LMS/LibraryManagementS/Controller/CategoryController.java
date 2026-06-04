package com.LMS.LibraryManagementS.Controller;

import com.LMS.LibraryManagementS.Entity.Category;
import com.LMS.LibraryManagementS.Service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("categories")
public class CategoryController {

    @Autowired
    CategoryService categoryService;

    @GetMapping("get")
    public ResponseEntity<List<Category>> getAllCategories(){
        List<Category> category=categoryService.getAllCategory();
        return new ResponseEntity<>(category,HttpStatus.OK);
    }

    @GetMapping("get/{id}")
    public ResponseEntity<Category> getCategory(@PathVariable int id){
        Category category=categoryService.getCategoryById(id);
        if(category==null)
            return ResponseEntity.notFound().build();
        return new ResponseEntity<>(category,HttpStatus.OK);
    }

    @PostMapping("add")
    public ResponseEntity<Category> saveCategory(@RequestBody Category category){
        Category createCategory=categoryService.saveOrUpdate(category);
        return new ResponseEntity<>(createCategory,HttpStatus.OK);
    }

    @PutMapping("put/{id}")
    public ResponseEntity<Category> updateCategory(@PathVariable int id,@RequestBody Category category){
       Category existCategory=categoryService.getCategoryById(id);
        if(existCategory==null)
            return ResponseEntity.notFound().build();
        category.setId(id);
        categoryService.saveOrUpdate(category);
        return new ResponseEntity<>(category,HttpStatus.OK);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable int id){
        Category category=categoryService.getCategoryById(id);
        if(category==null)
            return ResponseEntity.notFound().build();
        categoryService.deleteCategoryById(id);
        return ResponseEntity.noContent().build();
    }

}
