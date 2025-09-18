<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Exceptions\JWTException;
class UserController extends Controller
{
    public function index()
    {
        try {
            $data = User::get();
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
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            // 'contact' => 'required|string|unique:users,contact',
            'password' => 'required|min:4',
        ], [
            'name.required' => 'The full name is required',
            'email.required' => 'Email address is required',
            'email.email' => 'Please enter a valid email address',
            'email.unique' => 'This email is already registered',
            // 'contact.required' => 'Contact number is required',
            // 'contact.unique' => 'This contact number is already in use',
            'password.required' => 'Password is required',
            'password.min' => 'Password must be at least 4 characters',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            $newRecord = new User();
            $newRecord->name = $request->name;
            $newRecord->email = $request->email;
            $newRecord->password = bcrypt($request->password);

            if ($newRecord->save()) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Account created successfully!',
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


    function login(Request $request){
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
        ], [
            'email.email' => 'Please enter a valid email address',
            'password.required' => 'Password is required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        try {
            // Find the user by email
            $user = User::where('email', $request->email)->first();

            if($user && Hash::check($request->password, $user->password)) {
                $token = JWTAuth::fromUser($user);
                $data = [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'token' => $token,
                    'token_type' => 'Bearer',
                    'expires_in' => config('jwt.ttl') * 60 // in seconds
                ];

                return response()->json([
                    'status' => 'success',
                    'message' => 'Logged in successfully',
                    'data' => $data
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Invalid credentials UserName OR Password Try Again ..',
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


    public function refreshToken(Request $request)
    {
        try {
            $token = JWTAuth::parseToken()->refresh();

            return response()->json([
                'status' => 'success',
                'message' => 'Token refreshed successfully',
                'data' => [
                    'token' => $token,
                    'token_type' => 'Bearer',
                    'expires_in' => config('jwt.ttl') * 60
                ]
            ], 200);

        } catch (JWTException $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Token could not be refreshed',
                'error' => $e->getMessage()
            ], 401);
        }
    }
    function updatePassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required',
            'contact' => 'required',
            'password' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'required',
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
                'data' => null
            ], 422);
        }
        try {
            // Find the user by Contact
            $user = User::where('email', $request->email)
                ->where('contact', $request->contact)->first();

            // Check if user exists
            if (!$user) {
                return response()->json([
                    'status' => 'invalid',
                    'message' => 'Invalid Contact Or Email, Password Not updated. Try Again',
                    'data' => null
                ], 500);
            }

            // Hash and update password
            $user->password = Hash::make($request->password);
            $user->save();


            if ($user->save()) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Password updated successfully, Log in Now',
                    'data' => null
                ], 200);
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

            $data = User::find($id);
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
            'role' => 'required',
            'contact' => 'required',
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
            $record = User::find($request->updateId);
            if ($record) {
                $record->name = $request->name;
                $record->email = $request->email;
                $record->role = $request->role;
                $record->contact = $request->contact;
                $record->save();
                $data = User::all();

                return response()->json([
                    'status' => 'success',
                    'message' => 'Record updated successfully',
                    'data' => $data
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
        $validator = Validator ::make($request->all(), [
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
            $record = User::find($request->updateId);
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
