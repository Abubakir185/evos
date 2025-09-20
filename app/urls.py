from django.urls import path
from . import views, api_views


urlpatterns = [
    path("", views.HomePageView.as_view(), name="home"),
    path("cart/add/<int:product_id>/", api_views.add_item, name="add_to_cart"),
    path("cart/update/<int:item_id>/<str:action>/", views.update_cart, name="cart_update"),
    path("cart/remove/<int:item_id>/", views.remove_from_cart, name="cart_remove"),
    path("cart/items/", views.get_cart_items, name="cart_items"),
]
