using Microsoft.Extensions.Options;
using Million.RealEstate.Api.Configuration;
using Million.RealEstate.Api.Domain;
using MongoDB.Driver;

namespace Million.RealEstate.Api.Repositories
{
    public class PropertyRepository : IPropertyRepository
    {
        private readonly IMongoCollection<Property> _collection;

        public PropertyRepository(IOptions<MongoSettings> mongoOptions)
        {
            var settings = mongoOptions.Value;

            var client = new MongoClient(settings.ConnectionString);
            var database = client.GetDatabase(settings.DatabaseName);
            _collection = database.GetCollection<Property>(settings.PropertiesCollectionName);
        }

        public async Task<IReadOnlyList<Property>> SearchAsync(
            string? name,
            string? address,
            decimal? minPrice,
            decimal? maxPrice)
        {
            var filterBuilder = Builders<Property>.Filter;
            var filter = FilterDefinition<Property>.Empty;

            if (!string.IsNullOrWhiteSpace(name))
            {
                filter &= filterBuilder.Regex(p => p.Name, new MongoDB.Bson.BsonRegularExpression(name, "i"));
            }

            if (!string.IsNullOrWhiteSpace(address))
            {
                filter &= filterBuilder.Regex(p => p.Address, new MongoDB.Bson.BsonRegularExpression(address, "i"));
            }

            if (minPrice.HasValue)
            {
                filter &= filterBuilder.Gte(p => p.Price, minPrice.Value);
            }

            if (maxPrice.HasValue)
            {
                filter &= filterBuilder.Lte(p => p.Price, maxPrice.Value);
            }

            return await _collection.Find(filter).ToListAsync();
        }

        public async Task<Property?> GetByIdAsync(string id)
        {
            var filter = Builders<Property>.Filter.Eq(p => p.Id, id);
            return await _collection.Find(filter).FirstOrDefaultAsync();
        }
    }
}
