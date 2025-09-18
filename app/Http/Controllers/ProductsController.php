<?php

namespace App\Http\Controllers;

use App\Models\ProductsModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class ProductsController extends Controller
{
    public function index()
    {
        try {
            $data = ProductsModel::where("status",1)
            ->get(["id","shortName","description","name"]);
            if ($data) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Records fetched successfully',
                    'data' => $data
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Failed to fetched records',
                    'data' => null
                ], 500);
            }
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Database Error',
                'error' => $e->getMessage()
            ], 500);
        }
    }


    public function admin()
    {
        try {
            $data = ProductsModel::all();
            if ($data) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Records fetched successfully',
                    'data' => $data
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Failed to fetched records',
                    'data' => null
                ], 500);
            }
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Database Error',
                'error' => $e->getMessage()
            ], 500);
        }
    }
            // Helper method to handle image upload
    private function handleImageUpload($file, $folder)
    {
        if (!$file) {
            return null;
        }

        $fileName = Str::random(40) . '.' . $file->getClientOriginalExtension();
        $file->move(public_path("images/products/{$folder}"), $fileName);
        return "/images/products/{$folder}/{$fileName}";
    }

    // Helper method to clean up uploaded files on error
    private function cleanUpUploadedFiles($urls)
    {
        foreach ($urls as $url) {
            if ($url && file_exists(public_path($url))) {
                unlink(public_path($url));
            }
        }
    }
    public function store(Request $request)
    {
        $existingRecord = ProductsModel::where('name', $request->name)
            ->first();

        if ($existingRecord) {
            // Build error messages for each field that matches
            $errors = [];
            if ($existingRecord->name == $request->name) {
                $errors['name'] = ['This name already exists with these details'];
            }


            return response()->json([
                'status' => 'error',
                'message' => 'Given Record Data Already Exists',
                'errors' => $errors,
                'data' => null
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string',
            'image'=>'required',
            'stock' => 'required|integer',
            'status' => 'required|integer',
            'price' => 'required|integer',
            'originalPrice' => 'required|integer',
            'category' => 'required|integer',
            'rating' => 'required|integer',
            'features'=>'required',
            'specifications'=>'required',
            'productColors'=>'required',
            'description'=>'required',
            'longDescription'=>'required',
        ]);


        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
                'data' => null
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Handle main image
            $imageUrl = $this->handleImageUpload($request->file('image'), 'products');
            $image1Url = $this->handleImageUpload($request->file('image1'), 'products');
            $image2Url = $this->handleImageUpload($request->file('image2'), 'products');
            $image3Url = $this->handleImageUpload($request->file('image3'), 'products');

            $record = new ProductsModel();
            $record->name = $request->name;
            $record->stock = $request->stock;
            $record->price = $request->price;
            $record->originalPrice = $request->originalPrice;
            $record->category = $request->category;
            $record->rating = $request->rating;
            $record->description = $request->description;
            $record->status =$request->status;

            $record->features = $request->features;
            $record->longDescription =$request->longDescription;
            $record->specifications =$request->specifications;
            $record->productColors =$request->productColors;



            $record->image = $imageUrl;
            $record->image1 = $image1Url;
            $record->image2 = $image2Url;
            $record->image3 = $image3Url;
            $record->save();

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Record created successfully',
                'data' => null
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            // Clean up any uploaded files
            $this->cleanUpUploadedFiles([$imageUrl, $image1Url, $image2Url, $image3Url]);
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),//'Server error occurred',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    public function updateStock(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'stock' => 'required|integer|min:0',
        ]);

        $product = ProductsModel::find($validated['product_id']);
        $product->stock = $validated['stock'];
        $product->save();

        return response()->json([
            'status' => 'success',
            'message' => 'Product stock updated successfully',
            'data' => $product
        ]);
    }


    public function show(string $id)
    {
        try {

            $data = ProductsModel::find($id);
            if ($data) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Record fetched successfully',
                    'data' => $data
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record Not found. Try Again',
                    'data' => null
                ], 500);
            }

        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Database Error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string',
            'stock' => 'required|integer',
            'status' => 'required|integer',
            'price' => 'required|integer',
            'originalPrice' => 'required|integer',
            'category' => 'required|integer',
            'rating' => 'required|integer',
            'description' => 'required|string',
            'features'=>'required',
            'specifications'=>'required',
            'productColors'=>'required',
            'description'=>'required',
            'longDescription'=>'required',
            'updateId' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
                'data' => null
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Find the existing record
            $record = ProductsModel::find($request->updateId);
            if (!$record) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record not found',
                    'data' => null
                ], 404);
            }

            // Store old image paths for cleanup if needed
            $oldImages = [
                'image' => $record->image,
                'image1' => $record->image1,
                'image2' => $record->image2,
                'image3' => $record->image3
            ];

            // Handle image uploads for all four images
            $imageFields = ['image', 'image1', 'image2', 'image3'];
            $uploadedImages = [];

            foreach ($imageFields as $field) {
                if ($request->hasFile($field)) {
                    $image = $request->file($field);
                    $fileName = Str::random(40) . '.' . $image->getClientOriginalExtension();
                    $image->move(public_path('images/products/products'), $fileName);
                    $imageUrl = '/images/products/products/'.$fileName;
                    // Update the record with new image path
                    $record->{$field} = $imageUrl;
                    $uploadedImages[$field] = $imageUrl;
                }
            }

            // Update other fields
            $record->name = $request->name;
            $record->stock = $request->stock;
            $record->price = $request->price;
            $record->originalPrice = $request->originalPrice;
            $record->category = $request->category;
            $record->rating = $request->rating;
            $record->description = $request->description;
            $record->status =$request->status;

                $record->features = $request->features;
            $record->longDescription =$request->longDescription;
            $record->specifications =$request->specifications;
            $record->productColors =$request->productColors;
            $record->save();

            // Clean up old images that were replaced
            foreach ($uploadedImages as $field => $newImage) {
                if ($oldImages[$field] && file_exists(public_path($oldImages[$field]))) {
                    unlink(public_path($oldImages[$field]));
                }
            }

            DB::commit();
            return response()->json([
                'status' => 'success',
                'message' => 'Record updated successfully',
                'data' =>null
            ], 200);

        } catch (\Exception $e) {
            DB::rollBack();

            // Clean up any newly uploaded files if error occurred
            if (isset($uploadedImages)) {
                foreach ($uploadedImages as $imageUrl) {
                    if ($imageUrl && file_exists(public_path($imageUrl))) {
                        unlink(public_path($imageUrl));
                    }
                }
            }

            return response()->json([
                'status' => 'error',
                'message' => 'Server error occurred',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }

    public function destroy(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'updateId' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        DB::beginTransaction();
        try {
            $record = ProductsModel::find($request->updateId);
            if (!$record) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record not found',
                    'data' => null
                ], 404);
            }

            // Collect all image paths
            $imagesToDelete = [
                $record->image,
                $record->image1,
                $record->image2,
                $record->image3
            ];

            // Delete the record first
            if ($record->delete()) {
                // Delete all associated images if they exist
                foreach ($imagesToDelete as $imagePath) {
                    if ($imagePath) {
                        $fullPath = public_path($imagePath);
                        if (file_exists($fullPath)) {
                            unlink($fullPath);
                        }
                    }
                }

                DB::commit();
                return response()->json([
                    'status' => 'success',
                    'message' => 'Record deleted successfully',
                    'data' => null
                ], 200);
            } else {
                throw new \Exception("Failed to delete database record");
            }

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Operation failed',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }
}
