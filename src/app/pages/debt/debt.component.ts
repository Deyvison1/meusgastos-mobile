import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { IonicModule, IonModal } from '@ionic/angular';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { DebtDTO, DebtFilterDTO } from 'src/app/dtos/debt.dto';
import { DebtService } from 'src/app/services/debt.service';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { NotificationService } from 'src/app/services/notification.service';
import { addIcons } from 'ionicons';
import {
  addCircleOutline,
  addOutline,
  createOutline,
  trashOutline,
  cashOutline,
  checkmarkCircleOutline,
} from 'ionicons/icons';
import { OverlayEventDetail } from '@ionic/core/components';
import { UtilsCal } from 'src/app/utils/utils-cal';
import { CustomValidators } from 'src/app/validators/custom-validators';
import { ApiResponseDTO } from 'src/app/dtos/base/api-response.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { PageConfigDTO } from 'src/app/dtos/base/page-config.dto';
import { DEFAULT_PAGE_CONFIG } from 'src/app/dtos/base/page-config.constants';
import { KeyValueDTO } from 'src/app/dtos/key-value.dto';
import { EnumsService } from 'src/app/services/enums.service';
import { OnlyNumbersDirective } from 'src/app/directives/only-numbers-directive.directive';

interface ActionButton {
  color: string;
  fill: string;
  handle: (obj: DebtDTO) => void;
  name: string;
}

@Component({
  selector: 'app-debt',
  templateUrl: './debt.component.html',
  styleUrls: ['./debt.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    CurrencyPipe,
    DatePipe,
    OnlyNumbersDirective
  ],
})
export class DebtComponent implements OnInit {
  @ViewChild(IonModal) modal: IonModal;

  private notificationService = inject(NotificationService);
  private debtsService: DebtService = inject(DebtService);
  private fb: FormBuilder = inject(FormBuilder);
  private enumsService: EnumsService = inject(EnumsService);

  debts: DebtDTO[] = [];
  debtForm: FormGroup;
  paymentForm: FormGroup;
  filterForm: FormGroup;
  editingDebt: DebtDTO | null = null;
  isModalOpen: boolean = false;
  pageConfig: PageConfigDTO<DebtFilterDTO> = DEFAULT_PAGE_CONFIG;
  totalDebtsWithPayments: number = 0;
  expandedDebtId: string | null = null;
  keyValueDTO: KeyValueDTO[] = [];
  isModalPayment: boolean = false;

  configButtons: ActionButton[] = [
    {
      color: 'primary',
      fill: 'clear',
      handle: (dto: DebtDTO) => {
        this.edit(dto);
      },
      name: 'create-outline',
    },
    {
      color: 'danger',
      fill: 'clear',
      handle: (debt) => {
        this.remove(debt.id);
      },
      name: 'trash-outline',
    },
    {
      color: 'info',
      fill: 'clear',
      handle: (debt: DebtDTO) => {
        this.togglePayments(debt.id);
      },
      name: 'cash-outline',
    },
    {
      color: 'success',
      fill: 'clear',
      handle: (debt: DebtDTO) => {
        this.openModalPayment(debt);
      },
      name: 'checkmark-circle-outline',
    },
  ];
  totalDividas: number = 0;
  get price() {
    return this.debtForm.get('price');
  }

  ngOnInit() {
    this.getPaymentMethods();
    this.reset();
    this.initForm();
    this.initFilterForm();
    this.initPaymentForm();
    addIcons({
      createOutline,
      trashOutline,
      addOutline,
      addCircleOutline,
      cashOutline,
      checkmarkCircleOutline,
    });
  }



  openModalPayment(debt: DebtDTO) {
    this.paymentForm.reset();
    this.paymentForm.get('debtId')?.setValue(debt.id);
    this.isModalPayment = !this.isModalPayment;
  }

  getPaymentMethods() {
    this.enumsService.getPaymentMethods().subscribe({
      next: (res) => {
        this.keyValueDTO = res.data;
      },
    });
  }

  togglePayments(debtId: string) {
    if (this.expandedDebtId === debtId) {
      this.expandedDebtId = null;
    } else {
      this.expandedDebtId = debtId;
    }
  }

  confirmPayment() {
    console.log(this.paymentForm.value);
  }

  initForm() {
    this.debtForm = this.fb.group({
      name: [
        this.editingDebt ? this.editingDebt.name : '',
        [Validators.required],
      ],
      price: [
        this.editingDebt ? UtilsCal.formatCurrency(this.editingDebt.price) : '',
        [Validators.required, CustomValidators.nonZero()],
      ],
      description: [this.editingDebt ? this.editingDebt.description : ''],
    });
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      name: [''],
      price: [''],
    });
  }

  initPaymentForm() {
    this.paymentForm = this.fb.group({
      amount: [null, [Validators.required, CustomValidators.nonZero()]],
      description: [''],
      method: ['', [Validators.required]],
      debtId: ['', [Validators.required]],
    });
  }

  getAll(event?: any) {
    this.debtsService.getAll(this.pageConfig).subscribe({
      next: (res) => {
        const pageData = res.data;
        console.log(res);
        this.debts = [...this.debts, ...pageData.page.content];

        this.pageConfig.page++;
        this.totalDividas = pageData.totalDebts;
        this.totalDebtsWithPayments = pageData.totalDebtsWithPayments;

        if (pageData.page.last && event) {
          event.target.disabled = true;
        }
      },
    });
  }


  algumaCoisa() {
    this.duasCoisa();
  }

  duasCoisa(){

  }

  addNew() {
    this.editingDebt = null;
    this.initForm();
    this.isModalOpen = true;
  }

  edit(debt: DebtDTO) {
    this.editingDebt = debt;
    this.initForm();
    this.isModalOpen = true;
  }

  filter() {
    let filterValues: DebtFilterDTO = this.filterForm.value;
    if (filterValues.price) {
      filterValues.price = UtilsCal.parseCurrency(this.debtForm.value.price);
    }
    this.resetPagination();
    this.pageConfig.filters = filterValues;

    this.debts = [];

    this.getAll();
  }

  resetPagination(): void {
    this.pageConfig.page = 0;
    this.pageConfig.size = 10;
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === 'confirm') {
    }
  }

  cancel() {
    this.isModalOpen = false;
  }

  cancelPayment() {
    this.isModalPayment = false;
  }

  confirm() {
    this.save();
  }

  save() {
    this.debtForm.markAllAsTouched();
    if (this.debtForm.invalid) return;

    this.debtForm.disable();

    const debtData: DebtDTO = {
      ...this.editingDebt,
      name: this.debtForm.value.name,
      price: UtilsCal.parseCurrency(this.debtForm.value.price),
      description: this.debtForm.value.description,
    };

    const saveObservable = this.editingDebt
      ? this.debtsService.update(this.editingDebt.id, debtData)
      : this.debtsService.add(debtData);

    saveObservable.subscribe({
      next: (resp: ApiResponseDTO<DebtDTO>) => {
        this.debtForm.enable();
        this.debtForm.reset();
        this.notificationService.show(resp.message);
        this.reset();
        this.isModalOpen = false;
      },
      error: (err: HttpErrorResponse) => {
        const apiError = err.error as ApiResponseDTO<string[]>;
        apiError.data.forEach((msg) =>
          this.notificationService.show(msg, 'danger'),
        );
        this.debtForm.enable();
      },
    });
  }

  reset() {
    this.resetPagination();
    this.debts = [];
    this.getAll();
  }

  async remove(id: string) {
    const confirmed = await this.notificationService.confirm(
      'Confirmar Exclusão',
      'Tem certeza que deseja excluir esta dívida?',
    );

    if (!confirmed) return;

    this.debtsService.remove(id).subscribe((resp: ApiResponseDTO<void>) => {
      this.reset();
      this.notificationService.show(resp.message, 'success');
    });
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

  formatPaymentAmount(event: any) {
    const formatted = this.onPriceInput(event);
    if (formatted) {
      this.paymentForm.get('amount')?.setValue(formatted, { emitEvent: false });
    }
  }

  formatPriceFilter(event: any) {
    const formatted = this.onPriceInput(event);
    if (formatted) {
      this.filterForm.get('price')?.setValue(formatted, { emitEvent: false });
    }
  }
}
