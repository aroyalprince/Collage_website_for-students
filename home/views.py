from django.shortcuts import redirect, render, HttpResponse
from datetime import datetime
from home.models import Complain
from django.contrib.messages import constants as messages

def index(request):
    return render(request, 'web.html')


def gallery(request):
    return render(request, 'gallary.html')

def syllabus(request):
    return render(request, 'syllabus.html')

def cv(request):
    return render(request, 'cv.html')

def complain(request):
    if request.method == "POST":
        name = request.POST.get('name')
        email = request.POST.get('email')
        course = request.POST.get('course')
        semester = request.POST.get('semester')
        complaint = request.POST.get('complaint')
        complain = Complain(name=name, email=email, course=course, semester=semester, complaint=complaint, date= datetime.today() )
        complain.save()
        # messages.success(request, "Your complain has been submitted succesfully")
        return redirect('/complain/success/') 

    return render(request, 'complain.html')

def success(request):
    return render(request, 'success.html')

def about(request):
    return render(request, 'abouteiilm.html')

def dev(request):
    return render(request, 'developer.html')
