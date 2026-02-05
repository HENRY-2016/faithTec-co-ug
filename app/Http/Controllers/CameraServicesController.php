<?php

namespace App\Http\Controllers;

use App\Models\CameraServicesModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
class CameraServicesController extends Controller
{
    public function index()
    {
        try {
            $data = CameraServicesModel::where("status",1)
                    ->get(["id","title","image","image1","image2","image3","categoryId" ,"shortDescription","longDescription","highlights"]);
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
            $data = CameraServicesModel::all();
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
        $file->move(public_path("images/services/{$folder}"), $fileName);
        return "/images/services/{$folder}/{$fileName}";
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
        $existingRecord = CameraServicesModel::where('title', $request->title)
            ->where('categoryId', $request->categoryId)
            ->first();

        if ($existingRecord) {
            $errors = [];
            if ($existingRecord->title == $request->title) {
                $errors['title'] = ['This title already exists with these details'];
            }
            if ($existingRecord->categoryId == $request->categoryId) {
                $errors['categoryId'] = ['This categoryId already exists with these details'];
            }

            return response()->json([
                'status' => 'error',
                'message' => 'Given Record Data Already Exists',
                'errors' => $errors,
                'data' => null
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'image' => 'required',
            'categoryId' => 'required',
            'shortDescription' => 'required',
            'longDescription' => 'required',
            'highlights' => 'required',
            'status' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        DB::beginTransaction();
        try {
            // Handle main image
            $imageUrl = $this->handleImageUpload($request->file('image'), 'cameras');
            $image1Url = $this->handleImageUpload($request->file('image1'), 'cameras');
            $image2Url = $this->handleImageUpload($request->file('image2'), 'cameras');
            $image3Url = $this->handleImageUpload($request->file('image3'), 'cameras');

            $record = new CameraServicesModel();
            $record->title = $request->title;
            $record->status = $request->status;
            $record->image = $imageUrl;
            $record->image1 = $image1Url;
            $record->image2 = $image2Url;
            $record->image3 = $image3Url;
            $record->highlights = $request->highlights;
            $record->categoryId = $request->categoryId;
            $record->shortDescription = $request->shortDescription;
            $record->longDescription = $request->longDescription;
            $record->save();

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Record created successfully',
                'data' => $record
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            // Clean up any uploaded files
            $this->cleanUpUploadedFiles([$imageUrl, $image1Url, $image2Url, $image3Url]);
            return response()->json([
                'status' => 'error',
                'message' => 'Server error occurred',
                'error' => config('app.debug') ? $e->getMessage() : null
            ], 500);
        }
    }



    public function show(string $id)
    {
        try {

            $data = CameraServicesModel::find($id);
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
            'title' => 'required',
            'categoryId' => 'required',
            'shortDescription' => 'required',
            'longDescription' => 'required',
            'highlights' => 'required',
            'status' => 'required',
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
            $record = CameraServicesModel::find($request->updateId);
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
                    $image->move(public_path('images/services/cameras'), $fileName);
                    $imageUrl = '/images/services/cameras/'.$fileName;
                    // Update the record with new image path
                    $record->{$field} = $imageUrl;
                    $uploadedImages[$field] = $imageUrl;
                }
            }

            // Update other fields
            $record->title = $request->title;
            $record->status = $request->status;
            $record->highlights = $request->highlights;
            $record->categoryId = $request->categoryId;
            $record->shortDescription = $request->shortDescription;
            $record->longDescription = $request->longDescription;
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
            $record = CameraServicesModel::find($request->updateId);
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
