<?php

namespace App\Http\Controllers;

use App\Models\CameraCategoriesModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CameraCategoriesController extends Controller
{
    public function index()
    {
        try {
            $data = CameraCategoriesModel::where("status",1)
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
            $data = CameraCategoriesModel::all();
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
    public function store(Request $request){
        $existingRecord = CameraCategoriesModel::where('name', $request->name)
            ->where('shortName', $request->shortName)
            ->where('description', $request->description)
            ->first();

        if ($existingRecord) {
            // Build error messages for each field that matches
            $errors = [];
            if ($existingRecord->name == $request->name) {
                $errors['name'] = ['This name already exists with these details'];
            }
            if ($existingRecord->shortName == $request->shortName) {
                $errors['shortName'] = ['This short Name already exists with these details'];
            }
            if ($existingRecord->description == $request->description) {
                $errors['description'] = ['This description already exists with these details'];
            }

            return response()->json([
                'status' => 'error',
                'message' => 'Given Record Data Already Exists',
                'errors' => $errors,
                'data' => null
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'shortName' => 'required',
            'status' => 'required',
            'description' => 'required',
        ]);


        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
                'data' => null
            ], 422);
        }

        try {
            $record = new CameraCategoriesModel();
            $record->name = $request->name;
            $record->shortName = $request->shortName;
            $record->description = $request->description;
            $record->status =$request->status;


            if ($record->save()) {
                $data = CameraCategoriesModel::all();
                return response()->json([
                    'status' => 'success',
                    'message' => 'Record created successfully',
                    'data' => null
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record Not Created. Try Again',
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


    public function show(string $id)
    {
        try {

            $data = CameraCategoriesModel::find($id);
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
            'name' => 'required',
            'shortName' => 'required',
            'description' => 'required',
            'status' => 'required',
            'updateId' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'required',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            $record = CameraCategoriesModel::find($request->updateId);
            if ($record) {
                $record->name = $request->name;
                $record->status =$request->status;
                $record->shortName = $request->shortName;
                $record->description = $request->description;
                $record->save();
                return response()->json([
                    'status' => 'success',
                    'message' => 'Record updated successfully',
                    'data' => null
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record not found',
                ], 404);
            }
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Database Error',
                'error' => $e->getMessage()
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
                'status' => 'required',
                'message' => 'Validation failed',
                'errors' => "Delete Id Is Required",
            ], 422);
        }
        try {
            $record = CameraCategoriesModel::find($request->updateId);
            if ($record) {
                $record->delete();
                return response()->json([
                    'status' => 'success',
                    'message' => 'Record deleted successfully',
                    'data' => null
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Record not deleted. Try Again',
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
}
