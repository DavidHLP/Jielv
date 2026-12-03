import {Component} from '@angular/core';
import {ListPageTemplate} from './src/angular/list-page-template.component';
import {DetailPageTemplate} from './src/angular/detail-page-template.component';
import {FormPageTemplate} from './src/angular/form-page-template.component';
import {DashboardPageTemplate} from './src/angular/dashboard-page-template.component';

@Component({
  selector: 'app-angular-fixture',
  standalone: true,
  imports: [ListPageTemplate],
  template: '<app-list-page />',
})
export class ListHost {}

@Component({
  selector: 'app-angular-fixture',
  standalone: true,
  imports: [DetailPageTemplate],
  template: '<app-detail-page />',
})
export class DetailHost {}

@Component({
  selector: 'app-angular-fixture',
  standalone: true,
  imports: [FormPageTemplate],
  template: '<app-form-page />',
})
export class FormHost {}

@Component({
  selector: 'app-angular-fixture',
  standalone: true,
  imports: [DashboardPageTemplate],
  template: '<app-dashboard-page />',
})
export class DashboardHost {}
