from django.core.management.base import BaseCommand
from inventory.models import Product
class Command(BaseCommand):
    help = 'Insert sample products if the inventory is empty; never overwrite saved records.'
    def handle(self, *args, **options):
        if Product.objects.exists():
            self.stdout.write('Inventory already contains records; skipped.')
            return
        Product.objects.bulk_create([Product(name='Laptop',price=55000,stock=10),Product(name='Monitor',price=15000,stock=5),Product(name='Keyboard',price=1500,stock=0)])
        self.stdout.write(self.style.SUCCESS('Created three sample products.'))
