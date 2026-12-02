from rest_framework.test import APITestCase
from .models import Product
class ProductTests(APITestCase):
    def setUp(self):
        self.product = Product.objects.create(name='Laptop',price=55000,stock=1)
    def test_list(self):
        response = self.client.get('/api/products/')
        self.assertEqual(response.status_code,200)
        self.assertTrue(response.data[0]['available'])
    def test_create_and_validate(self):
        self.assertEqual(self.client.post('/api/products/',{'name':'Mouse','price':'1200.00','stock':20},format='json').status_code,201)
        self.assertEqual(self.client.post('/api/products/',{'name':'Bad','price':'-1','stock':0},format='json').status_code,400)
    def test_adjust_stock(self):
        url=f'/api/products/{self.product.pk}/adjust_stock/'
        response=self.client.post(url,{'change':-1},format='json')
        self.assertEqual(response.status_code,200)
        self.assertFalse(response.data['available'])
        self.assertEqual(self.client.post(url,{'change':-1},format='json').status_code,400)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock,0)
    def test_patch(self):
        response=self.client.patch(f'/api/products/{self.product.pk}/',{'stock':3},format='json')
        self.assertEqual(response.status_code,200)
        self.assertEqual(response.data['stock'],3)
