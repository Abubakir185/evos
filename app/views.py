from django.views.generic import TemplateView
from app.models import Category, Product, Cart, CartItem, Product, User
from django.http import JsonResponse
from django.shortcuts import get_object_or_404

class HomePageView(TemplateView):
    template_name = 'home.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['categories'] = Category.objects.prefetch_related('products').all()
        return context



def get_cart(user):
    cart, created = Cart.objects.get_or_create(user=user)
    return cart


# 🛒 Savatga qo‘shish
def add_to_cart(request, product_id):
    user = User.objects.first()  # test uchun
    cart = get_cart(user)
    product = get_object_or_404(Product, id=product_id)

    item, created = CartItem.objects.get_or_create(cart=cart, product=product)
    
    if not created:
        item.quantity += 1
        item.save()

    return JsonResponse({
        "id": item.id,
        "product": product.name,
        "quantity": item.quantity,
        "price": str(product.price),
        "total": str(sum(i.get_price() for i in cart.items.all())),
        "count": cart.items.count()
    })


# 🔄 Miqdor yangilash
def update_cart(request, item_id, action):
    user = User.objects.first()
    cart = get_cart(user)
    item = get_object_or_404(CartItem, id=item_id, cart=cart)
 
    if action == "plus":
        item.quantity += 1
        item.save()
    elif action == "minus":
        item.quantity -= 1
        if item.quantity <= 0:
            item.delete()
        else:
            item.save()

    return JsonResponse({
        "total": str(sum(i.get_price() for i in cart.items.all())),
        "count": cart.items.count()
    })


# ❌ O‘chirish
def remove_from_cart(request, item_id):
    user = User.objects.first()
    cart = get_cart(user)
    item = get_object_or_404(CartItem, id=item_id, cart=cart)
    item.delete()

    return JsonResponse({
        "total": str(sum(i.get_price() for i in cart.items.all())),
        "count": cart.items.count()
    })


# 👀 Hozirgi savat (panel ochilganda)
def get_cart_items(request):
    user = User.objects.first()
    cart = get_cart(user)
    items = []
    for i in cart.items.all():
        items.append({
            "id": i.id,
            "product": i.product.name,
            "quantity": i.quantity,
            "price": str(i.product.price),
            "total": str(i.get_price())
        })
    return JsonResponse({
        "items": items,
        "total": str(sum(i.get_price() for i in cart.items.all())),
        "count": cart.items.count()
    })
