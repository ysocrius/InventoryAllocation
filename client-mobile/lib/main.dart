import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:flutter/foundation.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Inventory Order',
      theme: ThemeData(
        primarySwatch: Colors.blue,
      ),
      home: const OrderScreen(),
    );
  }
}

class OrderScreen extends StatefulWidget {
  const OrderScreen({super.key});

  @override
  State<OrderScreen> createState() => _OrderScreenState();
}

class _OrderScreenState extends State<OrderScreen> {
  final TextEditingController _productIdController = TextEditingController(text: 'p1');
  final TextEditingController _quantityController = TextEditingController(text: '1');
  String _message = '';
  Color _messageColor = Colors.black;
  bool _isLoading = false;

  // Helper variable to avoid import dart:io crashing on web 
  // bool get kIsWeb => identical(0, 0.0); // No longer needed with foundation

  Future<void> _placeOrder() async {
    setState(() {
      _isLoading = true;
      _message = '';
    });

    final productId = _productIdController.text;
    final quantity = int.tryParse(_quantityController.text) ?? 0;

    // Web/Chrome uses localhost.
    String url = 'http://localhost:3000/order';
    
    // NOTE: If running on Android Emulator later, change this to 10.0.2.2
    // or use conditional imports to support both.
    // For now, verified for Chrome as requested.

    try {
      final response = await http.post(
        Uri.parse(url),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'productId': productId,
          'quantity': quantity,
        }),
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        setState(() {
          _message = 'Order Successful! ID: ${data['id']}';
          _messageColor = Colors.green;
        });
      } else {
        setState(() {
          _message = 'Error: ${data['error']}';
          _messageColor = Colors.red;
        });
      }
    } catch (e) {
      setState(() {
        _message = 'Connection Error: $e';
         _messageColor = Colors.red;
      });
    } finally {
      setState(() {
        _isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Inventory Allocation')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(
              controller: _productIdController,
              decoration: const InputDecoration(labelText: 'Product ID'),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: _quantityController,
              decoration: const InputDecoration(labelText: 'Quantity'),
              keyboardType: TextInputType.number,
            ),
            const SizedBox(height: 20),
            _isLoading
                ? const CircularProgressIndicator()
                : ElevatedButton(
                    onPressed: _placeOrder,
                    child: const Text('Place Order'),
                  ),
            const SizedBox(height: 20),
            Text(
              _message,
              style: TextStyle(color: _messageColor, fontSize: 16),
            ),
          ],
        ),
      ),
    );
  }
}
