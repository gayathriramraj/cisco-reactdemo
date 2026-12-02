from rest_framework import serializers
from .models import Product
from .services import is_in_stock
class ProductSerializer(serializers.ModelSerializer):
    available = serializers.SerializerMethodField()
    class Meta:
        model = Product
        fields = ['id','name','price','stock','available']
    def get_available(self, product):
        return is_in_stock(product)

class StockAdjustmentSerializer(serializers.Serializer):
    change = serializers.IntegerField(min_value=-1,max_value=1)
    def validate_change(self,value):
        if value == 0:
            raise serializers.ValidationError('Use +1 or -1.')
        return value
