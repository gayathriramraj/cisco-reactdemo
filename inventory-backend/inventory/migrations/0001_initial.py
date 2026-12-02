from decimal import Decimal
from django.db import migrations, models
import django.core.validators
class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [migrations.CreateModel(name='Product',fields=[
        ('id',models.BigAutoField(auto_created=True,primary_key=True,serialize=False,verbose_name='ID')),
        ('name',models.CharField(max_length=100)),
        ('price',models.DecimalField(decimal_places=2,max_digits=10,validators=[django.core.validators.MinValueValidator(Decimal('0.01'))])),
        ('stock',models.PositiveIntegerField(default=0,validators=[django.core.validators.MaxValueValidator(2147483647)])),
    ])]
