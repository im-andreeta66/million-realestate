using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Million.RealEstate.Api.Domain;
using Million.RealEstate.Api.Repositories;
using Million.RealEstate.Api.Services;
using NUnit.Framework;

namespace Million.RealEstate.Api.Tests.Services
{
    public class PropertyServiceTests
    {
        // Repositorio en memoria para pruebas unitarias.
        private class InMemoryPropertyRepository : IPropertyRepository
        {
            // Datos de ejemplo usados solo en tests.
            private readonly List<Property> _items = new()
            {
                new Property
                {
                    Id = "1",
                    Name = "Vista del Mar",
                    Address = "Ocean View",
                    Price = 500000,
                    IdOwner = "owner-01"
                },
                new Property
                {
                    Id = "2",
                    Name = "Apartamento Centro",
                    Address = "Downtown",
                    Price = 200000,
                    IdOwner = "owner-02"
                }
            };

            public Task<Property?> GetByIdAsync(string id)
            {
                var item = _items.FirstOrDefault(x => x.Id == id);
                return Task.FromResult(item);
            }

            public Task<IReadOnlyList<Property>> SearchAsync(
                string? name,
                string? address,
                decimal? minPrice,
                decimal? maxPrice)
            {
                IEnumerable<Property> query = _items;

                if (!string.IsNullOrWhiteSpace(name))
                {
                    query = query.Where(x =>
                        x.Name.Contains(name, StringComparison.OrdinalIgnoreCase));
                }

                if (!string.IsNullOrWhiteSpace(address))
                {
                    query = query.Where(x =>
                        x.Address.Contains(address, StringComparison.OrdinalIgnoreCase));
                }

                if (minPrice.HasValue)
                {
                    query = query.Where(x => x.Price >= minPrice.Value);
                }

                if (maxPrice.HasValue)
                {
                    query = query.Where(x => x.Price <= maxPrice.Value);
                }

                return Task.FromResult((IReadOnlyList<Property>)query.ToList());
            }
        }

        private IPropertyService _service = null!;

        [SetUp]
        // Inicializa una instancia del servicio usando el repositorio en memoria.

        public void SetUp()
        {
            _service = new PropertyService(new InMemoryPropertyRepository());
        }

        [Test]
        // Validamos coincidencia parcial en el nombre (case-insensitive).

        public async Task Search_ByName_ReturnsResults()
        {
            var result = await _service.SearchAsync("Vista", null, null, null);

            Assert.That(result.Count, Is.EqualTo(1));
            Assert.That(result[0].Name, Is.EqualTo("Vista del Mar"));
        }

        [Test]
        // Si el rango de precios es inválido (min > max) el servicio debe lanzar una excepción.

        public void SearchAsync_WhenMinPriceGreaterThanMax_ThrowsArgumentException()
        {
            Assert.ThrowsAsync<ArgumentException>(async () =>
            {
                await _service.SearchAsync(null, null, 600000, 100000);
            });
        }

        [Test]
        public async Task GetByIdAsync_WhenIdExists_ReturnsItem()
        {
            var result = await _service.GetByIdAsync("1");

            Assert.That(result, Is.Not.Null);
            Assert.That(result!.Name, Is.EqualTo("Vista del Mar"));
        }
    }
}
