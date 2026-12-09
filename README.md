# @geoalexidis/cartql-client

[![Total alerts](https://img.shields.io/lgtm/alerts/g/geoalexidis/cartql-client.svg?logo=lgtm&logoWidth=18)](https://lgtm.com/projects/g/geoalexidis/cartql-client/alerts/)
[![Language grade: JavaScript](https://img.shields.io/lgtm/grade/javascript/g/geoalexidis/cartql-client.svg?logo=lgtm&logoWidth=18)](https://lgtm.com/projects/g/geoalexidis/cartql-client/context:javascript)

Simple typed [cartql](https://cartql.com/) client created wit the help of https://genql.now.sh/

## GenQL CLI compatibility patch

`npm install` applies `patches/genql-cli+2.0.3.patch` through the `postinstall` script. It updates GenQL CLI's output-directory cleanup to use Rimraf 6's promise API; the patch is needed because the audit overrides install the patched Rimraf version, whose API is incompatible with the callback-based call in GenQL CLI 2.0.3.

Remove the patch when the selected `genql-cli` release handles cleanup using Rimraf's promise API (or no longer uses the incompatible callback API). Before removing it, inspect the installed/upstream cleanup helper and confirm the resolved Rimraf version still satisfies the security fix. Then delete the patch; if no patches remain, also remove `patch-package` and its `postinstall` script. Verify with a clean `npm install`, `npm audit`, and `npm run build`.

## Examples get and mutate

```javascript
import { createClient } from "@geoalexidis/cartql-client";

const client = createClient();
const cart__id = "123456789";

function getGenQL() {
  client
    .query({
      cart: [
        {
          id: cart__id
        },
        {
          items: {
            id: true,
            name: true,
            quantity: true
          }
        }
      ]
    })
    .then(x => console.log(x));
}

function mutateGenQl() {
  client
    .mutation({
      addItem: [
        {
          input: {
            cartId: cart__id,
            id: "012-345",
            name: "Not A Flamethrower",
            quantity: 1,
            price: 0
          }
        },
        {
          items: {
            id: true,
            name: true,
            quantity: true
          }
        }
      ]
    })
    .then(x => console.log(x));
}
```

## Response Examples

### Success

```json
{
  "data": {
    "cart": {
      "id": "123456789",
      "email": null,
      "isEmpty": false,
      "abandoned": false,
      "totalItems": 4,
      "totalUniqueItems": 1,
      "currency": {
        "code": "USD",
        "symbol": "$"
      },
      "subTotal": {
        "amount": 0,
        "formatted": "$0.00"
      },
      "shippingTotal": {
        "amount": 0,
        "formatted": "$0.00"
      },
      "taxTotal": {
        "amount": 0,
        "formatted": "$0.00"
      },
      "grandTotal": {
        "amount": 0,
        "formatted": "$0.00"
      },
      "attributes": [],
      "notes": null,
      "createdAt": "2020-10-01T14:13:28.466Z",
      "updatedAt": "2020-10-01T14:14:41.321Z",
      "items": [
        {
          "id": "012-345",
          "name": "Not A Flamethrower",
          "description": null,
          "images": [],
          "quantity": 4,
          "attributes": [],
          "unitTotal": {
            "amount": 0,
            "formatted": "$0.00"
          },
          "lineTotal": {
            "amount": 0,
            "formatted": "$0.00"
          },
          "createdAt": "2020-10-01T14:13:28.473Z",
          "updatedAt": "2020-10-01T14:14:41.321Z"
        }
      ]
    }
  }
}
```

### Error

```json
{
  "errors": [
    {
      "message": "Field \"cart\" argument \"id\" of type \"ID!\" is required, but it was not provided.",
      "locations": [
        {
          "line": 2,
          "column": 3
        }
      ],
      "extensions": {
        "code": "GRAPHQL_VALIDATION_FAILED"
      }
    }
  ]
}
```
