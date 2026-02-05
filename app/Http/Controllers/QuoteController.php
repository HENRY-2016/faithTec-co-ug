<?php

namespace App\Http\Controllers;

use App\Models\QuoteModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class QuoteController extends Controller
{
        public function index()
    {
        try {
            $data = QuoteModel::get(["id","name", "email","fullName","service", "address","contact","additionals"]);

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
        $existingRecord = QuoteModel::where('quotationNumber', $request->quotationNumber)
            ->first();

        if ($existingRecord) {
            $errors = [];
            if ($existingRecord->quotationNumber == $request->quotationNumber) {
                $errors['quotationNumber'] = ['This quotation number already exists with these details'];
            }

            return response()->json([
                'status' => 'error',
                'message' => 'Given Record Data Already Exists',
                'errors' => $errors,
                'data' => null
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'quotationNumber' => 'required',
            'customerDetails' => 'required',
            'serviceDetails' => 'required',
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
            $record = new QuoteModel();
            $record->quotationNumber = $request->quotationNumber;
            $record->customerDetails = $request->customerDetails;
            $record->serviceDetails = $request->serviceDetails;
            $record->status =0;

            if ($record->save()) {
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

            $data = QuoteModel::find($id);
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
            'email' => 'required',
            'service' => 'required',
            'message' => 'required',
            'fullName' => 'required',
            'contact' => 'required',
            'additionals' => 'required',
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
            $record = QuoteModel::find($request->updateId);
            if ($record) {
                $record->name = $request->name;
                $record->email = $request->email;
                $record->service = $request->service;
                $record->message =$request->message;
                $record->fullName =$request->fullName;
                $record->contact =$request->contact;
                $record->additionals =$request->additionals;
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
            $record = QuoteModel::find($request->updateId);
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
