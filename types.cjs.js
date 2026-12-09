module.exports = {
    "scalars": [
        1,
        3,
        4,
        6,
        9,
        12,
        31,
        32,
        33,
        34
    ],
    "types": {
        "Query": {
            "cart": [
                5,
                {
                    "id": [
                        1,
                        "ID!"
                    ],
                    "currency": [
                        2
                    ]
                }
            ],
            "__typename": [
                3
            ]
        },
        "ID": {},
        "CurrencyInput": {
            "code": [
                4
            ],
            "symbol": [
                3
            ],
            "thousandsSeparator": [
                3
            ],
            "decimalSeparator": [
                3
            ],
            "decimalDigits": [
                34
            ],
            "__typename": [
                3
            ]
        },
        "String": {},
        "CurrencyCode": {},
        "Cart": {
            "id": [
                1
            ],
            "currency": [
                7
            ],
            "email": [
                3
            ],
            "totalItems": [
                34
            ],
            "totalUniqueItems": [
                34
            ],
            "items": [
                8
            ],
            "subTotal": [
                10
            ],
            "shippingTotal": [
                10
            ],
            "taxTotal": [
                10
            ],
            "grandTotal": [
                10
            ],
            "isEmpty": [
                6
            ],
            "abandoned": [
                6
            ],
            "attributes": [
                11
            ],
            "notes": [
                3
            ],
            "createdAt": [
                12
            ],
            "updatedAt": [
                12
            ],
            "__typename": [
                3
            ]
        },
        "Boolean": {},
        "Currency": {
            "code": [
                4
            ],
            "symbol": [
                3
            ],
            "thousandsSeparator": [
                3
            ],
            "decimalSeparator": [
                3
            ],
            "decimalDigits": [
                34
            ],
            "__typename": [
                3
            ]
        },
        "CartItem": {
            "id": [
                1
            ],
            "name": [
                3
            ],
            "description": [
                3
            ],
            "type": [
                9
            ],
            "images": [
                3
            ],
            "unitTotal": [
                10
            ],
            "lineTotal": [
                10
            ],
            "quantity": [
                34
            ],
            "attributes": [
                11
            ],
            "createdAt": [
                12
            ],
            "updatedAt": [
                12
            ],
            "__typename": [
                3
            ]
        },
        "CartItemType": {},
        "Money": {
            "amount": [
                34
            ],
            "currency": [
                7
            ],
            "formatted": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "CustomCartAttribute": {
            "key": [
                3
            ],
            "value": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "Date": {},
        "Mutation": {
            "addItem": [
                5,
                {
                    "input": [
                        14,
                        "AddToCartInput!"
                    ]
                }
            ],
            "setItems": [
                5,
                {
                    "input": [
                        16,
                        "SetCartItemsInput!"
                    ]
                }
            ],
            "updateItem": [
                5,
                {
                    "input": [
                        18,
                        "UpdateCartItemInput!"
                    ]
                }
            ],
            "incrementItemQuantity": [
                5,
                {
                    "input": [
                        19,
                        "UpdateItemQuantityInput!"
                    ]
                }
            ],
            "decrementItemQuantity": [
                5,
                {
                    "input": [
                        19,
                        "UpdateItemQuantityInput!"
                    ]
                }
            ],
            "removeItem": [
                5,
                {
                    "input": [
                        20,
                        "RemoveCartItemInput!"
                    ]
                }
            ],
            "emptyCart": [
                5,
                {
                    "input": [
                        21,
                        "EmptyCartInput!"
                    ]
                }
            ],
            "updateCart": [
                5,
                {
                    "input": [
                        22,
                        "UpdateCartInput!"
                    ]
                }
            ],
            "deleteCart": [
                24,
                {
                    "input": [
                        23,
                        "DeleteCartInput!"
                    ]
                }
            ],
            "checkout": [
                27,
                {
                    "input": [
                        25,
                        "CheckoutInput!"
                    ]
                }
            ],
            "__typename": [
                3
            ]
        },
        "AddToCartInput": {
            "cartId": [
                1
            ],
            "id": [
                1
            ],
            "name": [
                3
            ],
            "description": [
                3
            ],
            "type": [
                9
            ],
            "images": [
                3
            ],
            "price": [
                34
            ],
            "currency": [
                2
            ],
            "quantity": [
                34
            ],
            "attributes": [
                15
            ],
            "__typename": [
                3
            ]
        },
        "CustomAttributeInput": {
            "key": [
                3
            ],
            "value": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "SetCartItemsInput": {
            "cartId": [
                1
            ],
            "items": [
                17
            ],
            "__typename": [
                3
            ]
        },
        "SetCartItemInput": {
            "id": [
                1
            ],
            "name": [
                3
            ],
            "description": [
                3
            ],
            "type": [
                9
            ],
            "images": [
                3
            ],
            "price": [
                34
            ],
            "currency": [
                2
            ],
            "quantity": [
                34
            ],
            "attributes": [
                15
            ],
            "__typename": [
                3
            ]
        },
        "UpdateCartItemInput": {
            "cartId": [
                1
            ],
            "id": [
                1
            ],
            "name": [
                3
            ],
            "description": [
                3
            ],
            "type": [
                9
            ],
            "images": [
                3
            ],
            "price": [
                34
            ],
            "quantity": [
                34
            ],
            "__typename": [
                3
            ]
        },
        "UpdateItemQuantityInput": {
            "cartId": [
                1
            ],
            "id": [
                1
            ],
            "by": [
                34
            ],
            "__typename": [
                3
            ]
        },
        "RemoveCartItemInput": {
            "cartId": [
                1
            ],
            "id": [
                1
            ],
            "__typename": [
                3
            ]
        },
        "EmptyCartInput": {
            "id": [
                1
            ],
            "__typename": [
                3
            ]
        },
        "UpdateCartInput": {
            "id": [
                1
            ],
            "currency": [
                2
            ],
            "email": [
                3
            ],
            "notes": [
                3
            ],
            "attributes": [
                15
            ],
            "__typename": [
                3
            ]
        },
        "DeleteCartInput": {
            "id": [
                1
            ],
            "__typename": [
                3
            ]
        },
        "DeletePayload": {
            "success": [
                6
            ],
            "message": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "CheckoutInput": {
            "cartId": [
                1
            ],
            "email": [
                3
            ],
            "notes": [
                3
            ],
            "shipping": [
                26
            ],
            "billing": [
                26
            ],
            "__typename": [
                3
            ]
        },
        "AddressInput": {
            "company": [
                3
            ],
            "name": [
                3
            ],
            "line1": [
                3
            ],
            "line2": [
                3
            ],
            "city": [
                3
            ],
            "state": [
                3
            ],
            "postalCode": [
                3
            ],
            "country": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "Order": {
            "id": [
                1
            ],
            "cartId": [
                1
            ],
            "email": [
                3
            ],
            "shipping": [
                28
            ],
            "billing": [
                28
            ],
            "items": [
                29
            ],
            "subTotal": [
                10
            ],
            "shippingTotal": [
                10
            ],
            "taxTotal": [
                10
            ],
            "grandTotal": [
                10
            ],
            "totalItems": [
                34
            ],
            "totalUniqueItems": [
                34
            ],
            "notes": [
                3
            ],
            "attributes": [
                30
            ],
            "status": [
                31
            ],
            "createdAt": [
                12
            ],
            "updatedAt": [
                12
            ],
            "__typename": [
                3
            ]
        },
        "Address": {
            "company": [
                3
            ],
            "name": [
                3
            ],
            "line1": [
                3
            ],
            "line2": [
                3
            ],
            "city": [
                3
            ],
            "state": [
                3
            ],
            "postalCode": [
                3
            ],
            "country": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "OrderItem": {
            "id": [
                1
            ],
            "name": [
                3
            ],
            "description": [
                3
            ],
            "type": [
                9
            ],
            "images": [
                3
            ],
            "unitTotal": [
                10
            ],
            "lineTotal": [
                10
            ],
            "quantity": [
                34
            ],
            "createdAt": [
                12
            ],
            "updatedAt": [
                12
            ],
            "attributes": [
                11
            ],
            "__typename": [
                3
            ]
        },
        "CustomAttribute": {
            "key": [
                3
            ],
            "value": [
                3
            ],
            "__typename": [
                3
            ]
        },
        "OrderStatus": {},
        "CacheControlScope": {},
        "Upload": {},
        "Int": {}
    }
}