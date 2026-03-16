import { Component, inject, OnInit } from '@angular/core';
import {
  IonMenu,
  IonContent,
  IonList,
  IonListHeader,
  IonNote,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonSplitPane,
} from '@ionic/angular/standalone';
import {
  cartOutline,
  cubeOutline,
  listOutline,
  mailOutline,
  cashOutline,
  listCircleOutline
} from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { KeycloakService } from '../services/keycloak.service';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [
    IonMenu,
    IonContent,
    IonList,
    IonListHeader,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
    RouterLink,
    RouterLinkActive,
  ],
})
export class FolderPage implements OnInit {
  private kc = inject(KeycloakService);
  public appPages = [
    { title: 'Debitos', url: '/folder/debt', icon: cashOutline },
    { title: 'Créditos', url: '/folder/credit', icon: cashOutline }
  ];

  constructor() {
    addIcons({
      mailOutline,
      listOutline,
      cartOutline,
      cubeOutline,
      cashOutline,
      listCircleOutline
    });
  }

  ngOnInit(): void {}

  getUsername() {
    return this.kc.getUsername();
  }

  isAuthenticated() {
    return this.kc.isAuthenticated();
  }

  goToProfile() {}

  logout() {}
}
