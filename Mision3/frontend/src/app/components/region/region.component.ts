import { Component, OnInit } from '@angular/core';
import { Country } from '../../models/country';
import { CountryService } from '../../services/country.service';
import { Region } from '../../models/region';
import { RegionService } from '../../services/region.service';

@Component({
  selector: 'app-region',
  templateUrl: './region.component.html',
  styleUrl: './region.component.css',
})
export class RegionComponent implements OnInit {
  countries: Country[] = [];
  regions: Region[] = [];
  region: Region = new Region();
  searchTerm = '';
  formError = '';

  constructor(
    private countryService: CountryService,
    private regionService: RegionService,
  ) {}
  ngOnInit(): void {
    this.loadCountries();
    this.loadRegions();
  }

  loadCountries() {
    this.countryService.getCountries().subscribe((data) => {
      this.countries = data;
    });
  }
  loadRegions() {
    this.regionService.getRegiones().subscribe((data) => {
      this.regions = data;
    });
  }

  saveRegion() {
    const name = (this.region.name || '').trim();
    if (name.length < 2) {
      this.formError =
        'El nombre de la region debe tener al menos 2 caracteres.';
      return;
    }
    if (!this.region.country) {
      this.formError = 'Debes seleccionar un pais.';
      return;
    }

    this.region.name = name;
    this.formError = '';
    this.regionService.createRegion(this.region).subscribe((data) => {
      this.loadRegions();
      this.region = new Region();
    });
  }

  get filteredRegions(): Region[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      return this.regions;
    }
    return this.regions.filter((r) => {
      const regionName = (r.name || '').toLowerCase();
      const countryName = (r.country?.name || '').toLowerCase();
      return regionName.includes(term) || countryName.includes(term);
    });
  }

  get regionsByCountry(): Array<{
    country: string;
    count: number;
    percent: number;
  }> {
    if (!this.regions.length) {
      return [];
    }

    const counter = new Map<string, number>();
    for (const r of this.regions) {
      const countryName = (r.country?.name || 'Sin pais').trim();
      counter.set(countryName, (counter.get(countryName) || 0) + 1);
    }

    const max = Math.max(...Array.from(counter.values()));

    return Array.from(counter.entries())
      .map(([country, count]) => ({
        country,
        count,
        percent: Math.round((count / max) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }
}
