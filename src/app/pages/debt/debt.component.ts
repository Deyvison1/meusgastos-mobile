import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { IonicModule, IonModal } from '@ionic/angular';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { DebtDTO } from 'src/app/dtos/debt.dto';
import { DebtService } from 'src/app/services/debt.service';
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

@Component({
  selector: 'app-debt',
  templateUrl: './debt.component.html',
  styleUrls: ['./debt.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, ReactiveFormsModule, CurrencyPipe],
})
export class DebtComponent implements OnInit {
  @ViewChild(IonModal) modal: IonModal;

  private notificationService = inject(NotificationService);
  private debtsService: DebtService = inject(DebtService);
  private fb: FormBuilder = inject(FormBuilder);

  debts: DebtDTO[] = [];
  debtForm: FormGroup;
  editingDebt: DebtDTO | null = null;
  isModalOpen: boolean = false;

  calculateForm: FormControl = new FormControl(null);
  isCalculateModalOpen = false;
  resultado: { totalDividas: number; saldo: number } | null = null;
  debtSelected: DebtDTO | null = null;
  // GETTER para o total das dívidas
  get totalDividas(): number {
    return this.debts.reduce((total, debt) => total + (debt.price || 0), 0);
  }

  ngOnInit() {
    this.getAll();
    this.initForm();
    addIcons({ createOutline, trashOutline, addOutline, addCircleOutline });
  }

  initForm() {
    this.debtForm = this.fb.group({
      name: [this.editingDebt ? this.editingDebt.name : ''],
      price: [this.editingDebt ? this.editingDebt.price : 0],
      description: [this.editingDebt ? this.editingDebt.description : ''],
    });
  }

  openCalculateModal(debt: DebtDTO) {
    this.debtSelected = debt;
    this.isCalculateModalOpen = true;
  }

  closeCalculateModal() {
    this.isCalculateModalOpen = false;
    this.resultado = null;
    this.debtSelected = null;
    this.calculateForm.reset();
  }

  calcularSaldo() {
    const valor = this.calculateForm.value;
    if (valor === null || valor <= 0) return;
    this.debtsService.calculate(valor).subscribe({
      next: (res) => {
        this.resultado = res;
      },
      error: () => {
        this.notificationService.show('Erro ao calcular o saldo!', 'danger');
      },
    });
  }

  getAll() {
    this.debtsService.getAll().subscribe((data) => {
      this.debts = data;
    });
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

  save() {
    this.debtForm.markAllAsTouched();
    if (this.debtForm.invalid) return;

    this.debtForm.disable();

    const debtData: DebtDTO = {
      ...this.editingDebt,
      name: this.debtForm.value.name,
      price: this.debtForm.value.price,
      description: this.debtForm.value.description,
    };

    const saveObservable = this.editingDebt
      ? this.debtsService.update(this.editingDebt.id, debtData)
      : this.debtsService.add(debtData);

    saveObservable.subscribe({
      next: () => {
        this.getAll();
        this.debtForm.enable();
        this.debtForm.reset();
        this.notificationService.show(
          this.editingDebt
            ? 'Dívida atualizada com sucesso!'
            : 'Dívida salva com sucesso!',
          'success',
        );
      },
      error: () => {
        this.debtForm.enable();
        this.notificationService.show('Erro ao salvar a dívida!', 'danger');
      },
    });
  }

  remove(id?: string) {
    if (!id) {
      this.notificationService.show('ID inválido!', 'danger');
      return;
    }

    this.debtsService.remove(id).subscribe({
      next: () => {
        this.getAll();
        this.notificationService.show(
          'Dívida removida com sucesso!',
          'success',
        );
      },
      error: () =>
        this.notificationService.show('Erro ao remover a dívida!', 'danger'),
    });
  }
}
