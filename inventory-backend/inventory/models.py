from decimal import Decimal
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
class Product(models.Model):
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10,decimal_places=2,validators=[MinValueValidator(Decimal('0.01'))])
    stock = models.PositiveIntegerField(default=0, validators=[MaxValueValidator(2147483647)])
    def __str__(self):
        return self.name
