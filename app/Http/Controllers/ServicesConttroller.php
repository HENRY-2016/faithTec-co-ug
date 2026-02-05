<?php

namespace App\Http\Controllers;

use App\Models\CameraServicesModel;
use App\Models\IctServicesModel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ServicesConttroller extends Controller
{
    public function ictServices()
    {
        try {
            $ict_categories = DB::table('ict_categories')
                ->select([
                    'ict_categories.id',
                    'ict_categories.name',
                    'ict_categories.shortName',
                    'ict_categories.description'
                ])
                ->get();

            $data = [];


            foreach ($ict_categories as $category) {
                $services = DB::table('ict_services')
                    ->where('categoryId', $category->id)
                    ->select([
                            "id",
                            "title",
                            "shortDescription",
                            "longDescription",
                            "highlights",
                            "image",
                            "image1",
                            "image2",
                            "image3",
                    ])
                    ->get()
                    ->map(function($service) {
                        $service->shortDescription = json_decode($service->shortDescription, true);
                        return (array)$service; // Convert object to array for consistency
                        $highlights->highlights = json_decode($service->highlights, true);
                        return (array)$highlights;
                        $longDescription->longDescription = json_decode($service->longDescription, true);
                        return (array)$longDescription;
                    })

                    ->toArray();

                $data[] = [
                    'id' => $category->id,
                    'name' => $category->name,
                    'shortName' => $category->shortName,
                    'description' => $category->description,
                    'services' => $services
                ];
            }

            if (!empty($data)) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Records fetched successfully',
                    'data' => $data
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'No records found',
                    'data' => null
                ], 404); // Changed to 404 for "not found" rather than 500 error
            }
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Database Error',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    public function ictServiceListById(string $id) {
        try {
            $data = IctServicesModel::find($id);

            if ($data) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Records fetched successfully',
                    'data' => [
                        'image' => $data->image,
                        'highlights' => $data->highlights,
                        'title' => $data->title
                    ]
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Service not found',
                    'data' => null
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


    public function camerasServices()
    {
        try {
            $camera_categories = DB::table('camera_categories')
                ->select([
                    'camera_categories.id',
                    'camera_categories.name',
                    'camera_categories.shortName',
                    'camera_categories.description'
                ])
                ->get();

            $data = [];


            foreach ($camera_categories as $category) {
                $services = DB::table('camera_services')
                    ->where('categoryId', $category->id)
                    ->select([
                            "id",
                            "title",
                            "shortDescription",
                            "longDescription",
                            "highlights",
                            "image",
                            "image1",
                            "image2",
                            "image3",
                    ])
                    ->get()
                    ->map(function($service) {
                        $service->shortDescription = json_decode($service->shortDescription, true);
                        return (array)$service; // Convert object to array for consistency
                        $highlights->highlights = json_decode($service->highlights, true);
                        return (array)$highlights;
                        $longDescription->longDescription = json_decode($service->longDescription, true);
                        return (array)$longDescription;
                    })

                    ->toArray();

                $data[] = [
                    'id' => $category->id,
                    'name' => $category->name,
                    'shortName' => $category->shortName,
                    'description' => $category->description,
                    'services' => $services
                ];
            }

            if (!empty($data)) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Records fetched successfully',
                    'data' => $data
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'No records found',
                    'data' => null
                ], 404); // Changed to 404 for "not found" rather than 500 error
            }
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Database Error',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function camerasServiceListById(string $id) {
        try {
            $data = CameraServicesModel::find($id);
            if ($data) {
                return response()->json([
                    'status' => 'success',
                    'message' => 'Records fetched successfully',
                    'data' => [
                        'image' => $data->image,
                        'highlights' => $data->highlights,
                        'title' => $data->title
                    ]
                ], 200);
            } else {
                return response()->json([
                    'status' => 'error',
                    'message' => 'Service not found',
                    'data' => null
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


}
