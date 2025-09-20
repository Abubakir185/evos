
from rest_framework.decorators import api_view

from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt


from rest_framework.response import Response

from .models import Cart, CartItem, Product

User = get_user_model()


def get_cart(user):
    cart, created = Cart.objects.get_or_create(user=user)
    return cart


@api_view(['POST'])
def add_item(request, product_id):
    user = User.objects.first()  # test uchun
    cart = get_cart(user)
    product = get_object_or_404(Product, id=product_id)
    item, created = CartItem.objects.get_or_create(cart=cart, product=product)
    if not created:
        item.quantity += 1
        item.save()

    return Response({
        "id": item.id,
        "product": product.name,
        "quantity": item.quantity,
        "price": str(product.price),
        # "total": str(sum(i.get_price() for i in cart.items.all())),
        # "count": cart.items.count()
    })


