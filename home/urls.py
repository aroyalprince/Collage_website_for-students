from django.contrib import admin
from django.urls import path
from home import views

from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),         

    path('gallery/', views.gallery, name='gallery'),
    path('syllabusy/', views.syllabus, name='syllabus'),
    path('cv/', views.cv, name='cv' ),
    path('complain/', views.complain, name='complain'),
     path('complain/success/', views.success, name='complain-success'),
    path('about/', views.about, name='about'),
    path('dev/', views.dev, name='dev')
]

