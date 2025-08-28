from django.contrib import admin
from app.models import Cart, CartItem, Category, User, Product, Order, OrderItem

# Register your models here.

admin.site.register(User)
admin.site.register(Cart)
admin.site.register(CartItem)
admin.site.register(Category)
admin.site.register(Product)
admin.site.register(Order)
admin.site.register(OrderItem)