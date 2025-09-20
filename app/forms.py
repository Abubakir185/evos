from django import forms
from .models import User

class CustomerForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['full_name', 'phone', 'address']
