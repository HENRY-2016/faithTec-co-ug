<?php

namespace App\Http\Controllers;

use App\Models\SliderModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class SliderController extends Controller
{
    public function index()
    {
        try {
            $data = SliderModel::where("status",1)
                ->get(["id","title","image","link","description" ,"button"]);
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
            $data = SliderModel::all();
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

    public function store(Request $request) {
        $existingRecord = SliderModel::where('title', $request->title)
            ->where('link', $request->link)
            ->where('button', $request->button)
            ->first();

        if ($existingRecord) {
            $errors = [];
            if ($existingRecord->title == $request->title) {
                $errors['title'] = ['This title already exists with these details'];
            }
            if ($existingRecord->link == $request->link) {
                $errors['link'] = ['This link already exists with these details'];
            }
            if ($existingRecord->button == $request->button) {
                $errors['button'] = ['This button already exists with these details'];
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
            'link' => 'required',
            'button' => 'required',
            'status' => 'required',
            'description'=>'required',
            'image' => 'required',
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
            $imageUrl = null;
            if ($request->hasFile('image')) {
                $image = $request->file('image');
                $fileName = Str::random(40) . '.' . $image->getClientOriginalExtension();
                $image->move(public_path('images/slider'), $fileName);
                $imageUrl = '/images/slider/'.$fileName;
            }

            $record = new SliderModel();
            $record->image = $imageUrl;
            $record->title = $request->title;
            $record->status = $request->status;
            $record->link = $request->link;
            $record->description = $request->description;
            $record->button = $request->button;
            $record->save();

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Record created successfully',
                'data' => null
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();

            // Clean up uploaded file if exists
            if (isset($fileName) && file_exists(public_path('images/slider/' . $fileName))) {
                unlink(public_path('images/slider/' . $fileName));
            }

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

            $data = SliderModel::find($id);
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
            'status' => 'required',
            'link' => 'required',
            'button' => 'required',
            'description'=>'required',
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
            $record = SliderModel::find($request->updateId);
            if (!$record) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record not found',
                    'data' => null
                ], 404);
            }

            $oldImage = $record->image; // Store old image path for cleanup if needed

            // Handle image upload only if new image is provided
            if ($request->hasFile('image')) {
                $image = $request->file('image');
                $fileName = Str::random(40) . '.' . $image->getClientOriginalExtension();
                // Store new image
                $image->move(public_path('images/slider'), $fileName);
                $imageUrl = '/images/slider/'.$fileName;

                // Update image path
                $record->image = $imageUrl;

                // Delete old image if it exists
                if ($oldImage && file_exists(public_path($oldImage))) {
                    unlink(public_path($oldImage));
                }
            }

            // Update other fields
            $record->title = $request->title;
            $record->link = $request->link;
            $record->status = $request->status;
            $record->description = $request->description;
            $record->button = $request->button;
            $record->save();

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Record updated successfully',
                'data' => [
                    'id' => $record->id,
                    'title' => $record->title,
                    'image_url' => $record->image
                ]
            ], 200);

        } catch (\Exception $e) {
            DB::rollBack();

            // Clean up uploaded file if exists
            if (isset($fileName) && file_exists(public_path('images/slider/' . $fileName))) {
                unlink(public_path('images/slider/' . $fileName));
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
            $record = SliderModel::find($request->updateId);
            if (!$record) {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record not found',
                    'data' => null
                ], 404);
            }

            // Delete associated image if it exists
            if ($record->image) {
                $fullPath = public_path($record->image);
                if (file_exists($fullPath)) {
                    unlink($fullPath);
                }
            }

            if ($record->delete()) {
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
