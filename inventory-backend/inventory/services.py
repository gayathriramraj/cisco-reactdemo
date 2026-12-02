from django.db.models import F
from rest_framework.exceptions import ValidationError
from .models import Product

def is_in_stock(product):
    return product.stock > 0

def change_stock(product_id, change):
    # Database-side arithmetic prevents lost increments and negative quantities.
    changed = Product.objects.filter(pk=product_id, stock__gte=max(0,-change), stock__lte=2147483647-max(0,change)).update(stock=F('stock')+change)
    if not changed:
        raise ValidationError({'stock':'Stock adjustment is not possible.'})
    return Product.objects.get(pk=product_id)
