import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { IonicModule, IonModal } from '@ionic/angular';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { NotificationService } from 'src/app/services/notification.service';
import { addIcons } from 'ionicons';
import {
  addCircleOutline,
  addOutline,
  createOutline,
  trashOutline,
} from 'ionicons/icons';
import { OverlayEventDetail } from '@ionic/core/components';
import { CreditDTO, CreditFilterDTO } from 'src/app/dtos/credit.dto';
import { CustomValidators } from 'src/app/validators/custom-validators';
import { UtilsCal } from 'src/app/utils/utils-cal';
import { DebtDTO } from 'src/app/dtos/debt.dto';
import { ApiResponseDTO } from 'src/app/dtos/base/api-response.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { CreditService } from 'src/app/services/credit.service';
import { PageConfigDTO } from 'src/app/dtos/base/page-config.dto';
import { DEFAULT_PAGE_CONFIG } from 'src/app/dtos/base/page-config.constants';
import { OnlyNumbersDirective } from 'src/app/directives/only-numbers-directive.directive';

@Component({
  selector: 'app-credit',
  templateUrl: './credit.component.html',
  styleUrls: ['./credit.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, ReactiveFormsModule, CurrencyPipe, OnlyNumbersDirective],
})
export class CreditComponent implements OnInit {
  @ViewChild(IonModal) modal: IonModal;
  private notificationService = inject(NotificationService);
  private creditService: CreditService = inject(CreditService);
  private fb: FormBuilder = inject(FormBuilder);

  pageConfig: PageConfigDTO<CreditFilterDTO> = DEFAULT_PAGE_CONFIG;
  credits: CreditDTO[] = [];
  creditForm: FormGroup;
  editingCredit: CreditDTO | null = null;
  isModalOpen: boolean = false;
  filterForm: FormGroup;
  totalCredits: number = 0;
  creditSelected: CreditDTO | null = null;
  totalDebtsWithPaymentsInStatusCOMPLETED: number = 0;

  get price() {
    return this.creditForm.get('price');
  }

  ngOnInit() {
    this.reset();
    this.initForm();
    this.initFilterForm();
    addIcons({ createOutline, trashOutline, addOutline, addCircleOutline });
  }

  initForm() {
    this.creditForm = this.fb.group({
      name: [
        this.editingCredit ? this.editingCredit.name : '',
        [Validators.required],
      ],
      price: [
        this.editingCredit
          ? UtilsCal.formatCurrency(this.editingCredit.price)
          : '',
        [Validators.required, CustomValidators.nonZero()],
      ],
      description: [this.editingCredit ? this.editingCredit.description : ''],
    });
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      name: [''],
      price: [''],
    });
  }

  filter() {
    let filterValues: CreditFilterDTO = this.filterForm.value;
    if (filterValues.price) {
      filterValues.price = UtilsCal.parseCurrency(this.creditForm.value.price);
    }
    this.resetPagination();
    this.pageConfig.filters = filterValues;

    this.credits = [];

    this.getAll();
  }

  resetPagination(): void {
    this.pageConfig.page = 0;
    this.pageConfig.size = 10;
  }

  getAll(event?: any) {
    this.creditService.getAll(this.pageConfig).subscribe({
      next: (res) => {
        const pageData = res.data;

        this.credits = [...this.credits, ...pageData.page.content];

        this.pageConfig.page++;
        this.totalCredits = pageData.totalCredits;
        this.totalDebtsWithPaymentsInStatusCOMPLETED = pageData.totalDebtsWithPaymentsInStatusCOMPLETED;

        if (pageData.page.last && event) {
          event.target.disabled = true;
        }
      },
    });
  }

  addNew() {
    this.editingCredit = null;
    this.initForm();
    this.isModalOpen = true;
  }

  reset() {
    this.resetPagination();
    this.credits = [];
    this.getAll();
  }

  edit(credit: CreditDTO) {
    this.editingCredit = credit;
    this.initForm();
    this.isModalOpen = true;
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'confirm') {
    }
  }

  cancel() {
    this.isModalOpen = false;
  }

  confirm() {
    this.save();
    this.isModalOpen = false;
  }

  private onPriceInput(event: any) {
    let value = event.target.value;

    // Remove tudo que não for número
    value = value.replace(/\D/g, '');

    if (!value) {
      this.price?.setValue('');
      return '';
    }

    // Converte para número decimal
    const numericValue = parseFloat(value) / 100;

    // Formata para moeda BR
    const formatted = UtilsCal.formatCurrency(numericValue);

    // Atualiza o input
    this.price?.setValue(formatted, { emitEvent: false });
    return formatted;
  }

  formatPrice(event: any) {
    const formatted = this.onPriceInput(event);
    if (formatted) {
      this.price?.setValue(formatted, { emitEvent: false });
    }
  }

  formatPriceFilter(event: any) {
    const formatted = this.onPriceInput(event);
    if (formatted) {
      this.filterForm.get('price')?.setValue(formatted, { emitEvent: false });
    }
  }

  save() {
    this.creditForm.markAllAsTouched();
    if (this.creditForm.invalid) return;

    this.creditForm.disable();

    const creditData: CreditDTO = {
      ...this.editingCredit,
      name: this.creditForm.value.name,
      price: UtilsCal.parseCurrency(this.creditForm.value.price),
      description: this.creditForm.value.description,
    };

    const saveObservable = this.editingCredit
      ? this.creditService.update(this.editingCredit.id, creditData)
      : this.creditService.add(creditData);

    saveObservable.subscribe({
      next: (resp: ApiResponseDTO<CreditDTO>) => {
        this.creditForm.enable();
        this.creditForm.reset();
        this.notificationService.show(resp.message);
        this.reset();
      },
      error: (err: HttpErrorResponse) => {
        const apiError = err.error as ApiResponseDTO<string[]>;

        apiError.data.forEach((msg) =>
          this.notificationService.show(msg, 'danger'),
        );
      },
    });
  }

  async remove(id: string) {
    const confirmed = await this.notificationService.confirm(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir este crédito?',
    );

    if (!confirmed) return;

    this.creditService.remove(id).subscribe((resp: ApiResponseDTO<void>) => {
      this.reset();

      this.notificationService.show(resp.message, 'success');
    });
  }
}
