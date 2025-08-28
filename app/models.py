from django.db import models
from django.utils.text import slugify


class User(models.Model):
    full_name = models.CharField(max_length=50, null=False)
    phone = models.CharField(max_length=17, blank=True, null=False)
    address = models.CharField(max_length=255, null=False)

    def __str__(self):
        return self.full_name
    

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(unique=True, blank=True, null=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name.lower())
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, null=True, blank=True,  related_name="products")
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, null=True, blank=True)
    image_file = models.ImageField(upload_to='products/', null=True, blank=True)  # Asosiy rasm
    image_url = models.URLField(max_length=255, null=True, blank=True)           # Agar tashqi URL ishlatilsa
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)  # aniqroq uchun DecimalField

    def __str__(self):
        return self.name
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name.lower())
        super().save(*args, **kwargs)

    def get_image(self):
        """ Mahsulot rasmi (agar upload qilingan bo‘lsa uni, bo‘lmasa tashqi URL qaytaradi) """
        if self.image_file:
            return self.image_file.url
        elif self.image_url:
            return self.image_url
        return None


class Cart(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Cart of {self.user.full_name}"


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.quantity} x {self.product.name} for {self.cart.user.full_name}"

    def get_price(self):
        return self.product.price * self.quantity


class Order(models.Model):
    STATUS_CHOICES = (
        ("kutishda", "Kutishda"),
        ("tolangan", "Tolangan"),
        ("jonatilgan", "Jonatilgan"),
        ("tugatilgan", "Tugatilgan"),
        ("bekor qilingan", "Bekor qilingan"),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    total_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default="kutishda")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} by {self.user.full_name}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.quantity} x {self.product.name} in Order {self.order.id}"

    def get_price(self):
        return self.product.price * self.quantity

