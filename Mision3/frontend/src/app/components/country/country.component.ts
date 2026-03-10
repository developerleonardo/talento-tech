import { Component, OnInit } from '@angular/core';
import { Country } from '../../models/country';
import { CountryService } from '../../services/country.service';

@Component({
  selector: 'app-country',
  templateUrl: './country.component.html',
  styleUrl: './country.component.css',
})
export class CountryComponent implements OnInit {
  countries: Country[] = [];
  newCountry: Country = new Country();
  searchTerm = '';
  formError = '';

  constructor(private countryService: CountryService) {}
  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries() {
    this.countryService.getCountries().subscribe((data) => {
      this.countries = data;
    });
  }

  saveCountry() {
    const name = (this.newCountry.name || '').trim();
    if (name.length < 2) {
      this.formError = 'El nombre del pais debe tener al menos 2 caracteres.';
      return;
    }

    this.newCountry.name = name;
    this.formError = '';
    this.countryService.createCountry(this.newCountry).subscribe((data) => {
      this.loadCountries();
      this.newCountry = new Country();
    });
  }

  get filteredCountries(): Country[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      return this.countries;
    }
    return this.countries.filter((c) =>
      (c.name || '').toLowerCase().includes(term),
    );
  }
}
