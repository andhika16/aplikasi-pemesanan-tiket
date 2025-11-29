<?php
namespace App\Http\Controllers;

use App\Models\Order;
use App\Services\OrderService;
use App\Services\PaymentService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class OrderController extends Controller
{
    protected OrderService $orderService;
    protected PaymentService $paymentService;

    public function __construct(OrderService $orderService, PaymentService $paymentService)
    {
        $this->orderService = $orderService;
        $this->paymentService = $paymentService;
    }

    /**
     * Get user's orders
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        try {
            $orders = $this->orderService->getUserOrders(Auth::user());
            return response()->json($orders);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal mengambil data pesanan',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Create new order
     *
     * @param Request $request
     * @return JsonResponse
     */
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'travel_schedule_id' => 'required|exists:travel_schedules,id',
            'jumlah_tiket' => 'required|integer|min:1'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $order = $this->orderService->createOrder(Auth::user(), $request->all());

            return response()->json([
                'message' => 'Pemesanan berhasil',
                'data' => $order
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Update order schedule
     *
     * @param Request $request
     * @param int $id
     * @return JsonResponse
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'travel_schedule_id' => 'required|exists:travel_schedules,id'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $order = Order::where('user_id', Auth::id())->findOrFail($id);
            $updatedOrder = $this->orderService->updateOrder($order, $request->all());

            return response()->json([
                'message' => 'Jadwal pesanan berhasil diupdate',
                'data' => $updatedOrder
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Delete order
     *
     * @param int $id
     * @return JsonResponse
     */
    public function destroy(int $id): JsonResponse
    {
        try {
            $order = Order::where('user_id', Auth::id())->findOrFail($id);
            $this->orderService->deleteOrder($order);

            return response()->json([
                'message' => 'Pesanan berhasil dihapus'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Get all orders (admin only)
     *
     * @return JsonResponse
     */
    public function adminIndex(): JsonResponse
    {
        try {
            $orders = $this->orderService->getAllOrders();
            return response()->json($orders);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal mengambil data pesanan',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Submit payment confirmation
     *
     * @param Request $request
     * @param int $orderId
     * @return JsonResponse
     */
    public function paymentConfirm(Request $request, int $orderId): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'payment_method' => 'required|string',
            'payment_proof' => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $order = Order::where('user_id', Auth::id())->findOrFail($orderId);
            $payment = $this->paymentService->submitPayment($order, $request->all());

            return response()->json([
                'message' => 'Pembayaran dikirim, silakan tunggu konfirmasi admin',
                'data' => $payment
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => $e->getMessage()
            ], 400);
        }
    }

    /**
     * Get order invoice
     *
     * @param int $orderId
     * @return JsonResponse
     */
    public function invoice(int $orderId): JsonResponse
    {
        try {
            $order = Order::findOrFail($orderId);
            
            // Check if user owns this order or is admin
            if ($order->user_id !== Auth::id() && !Auth::user()->role === 'admin') {
                return response()->json([
                    'message' => 'Akses ditolak'
                ], 403);
            }

            $invoice = $this->orderService->generateInvoice($order);

            return response()->json(['invoice' => $invoice]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal mengambil invoice',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

