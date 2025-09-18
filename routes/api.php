<?php

use App\Http\Controllers\CategoriesController;
use App\Http\Controllers\OrdersController;
use App\Http\Controllers\ProductsController;
use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');



// User
Route::prefix("/user1")->group(function(){
    Route::get('/list', [UserController::class, 'index']);
    Route::post('/store', [UserController::class, 'store']);
    Route::post('/login', [UserController::class, 'userLogin']);
    Route::get('/show/{id}', [UserController::class, 'show']);
    Route::post('/update', [UserController::class, 'update']);
    Route::post('/delete', [UserController::class, 'destroy']);
});



// JWT Action : User
Route::group(['middleware' => 'api', 'prefix' => 'user'], function () {
    Route::post('/register', [UserController::class, 'register']);
    Route::post('/login', [UserController::class, 'login']);
    Route::post('/refresh', [UserController::class, 'refreshToken']);
    Route::post('/logout', [UserController::class, 'logout'])->middleware('auth:api');
    Route::post('/refresh', [UserController::class, 'refresh'])->middleware('auth:api');
    Route::post('/profile', [UserController::class, 'profile'])->middleware('auth:api');
});


// Public
Route::prefix("/shop")->group(function(){
    Route::get('/products/list', [ProductsController::class, 'index']);
});


// JWT Action : Categories
// Route::group(['middleware' => 'api', 'prefix' => 'user/categories'], function () {
//     Route::get('/list', [CategoriesController::class, 'index'])->middleware('auth:api');
//     Route::get('/names', [CategoriesController::class, 'names'])->middleware('auth:api');
//     Route::post('/store', [CategoriesController::class, 'store'])->middleware('auth:api');
//     Route::post('/update', [CategoriesController::class, 'update'])->middleware('auth:api');
//     Route::post('/delete', [CategoriesController::class, 'destroy'])->middleware('auth:api');
// });



//JWT Action : Products
// Route::group(['middleware' => 'api', 'prefix' => 'user/products'], function () {
//     Route::get('/list', [ProductsController::class, 'admin'])->middleware('auth:api');
//     Route::post('/store', [ProductsController::class, 'store'])->middleware('auth:api');
//     Route::post('/update', [ProductsController::class, 'update'])->middleware('auth:api');
//     Route::post('/delete', [ProductsController::class, 'destroy'])->middleware('auth:api');
// });


Route::prefix("/user/categories")->group(function(){
    Route::get('/list', [CategoriesController::class, 'index']);
    Route::get('/names', [CategoriesController::class, 'names']);
    Route::post('/store', [CategoriesController::class, 'store']);
    Route::post('/update', [CategoriesController::class, 'update']);
    Route::post('/delete', [CategoriesController::class, 'destroy']);
});

Route::prefix("/user/products")->group(function(){
    Route::get('/list', [ProductsController::class, 'admin']);
    Route::post('/store', [ProductsController::class, 'store']);
    Route::post('/update', [ProductsController::class, 'update']);
    Route::post('/delete', [ProductsController::class, 'destroy']);
    Route::post('/update-stock', [ProductsController::class, 'updateStock']);
});

Route::prefix("/user/orders")->group(function(){
    Route::get('/list', [OrdersController::class, 'index']);
    Route::post('/store', [OrdersController::class, 'store']);
    Route::post('/update', [OrdersController::class, 'update']);
    Route::post('/delete', [OrdersController::class, 'destroy']);
});
