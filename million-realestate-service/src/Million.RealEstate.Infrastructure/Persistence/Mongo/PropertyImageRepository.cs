using Microsoft.Extensions.Options;
using Million.RealEstate.Api.Configuration;
using Million.RealEstate.Api.Domain;
using MongoDB.Driver;

namespace Million.RealEstate.Api.Repositories
{
    public class PropertyImageRepository : IPropertyImageRepository
    {
        private readonly IMongoCollection<PropertyImage> _collection;

        public PropertyImageRepository(IOptions<MongoSettings> mongoOptions)
        {
            var settings = mongoOptions.Value;
            var client = new MongoClient(settings.ConnectionString);
            var database = client.GetDatabase(settings.DatabaseName);

            _collection = database.GetCollection<PropertyImage>(settings.PropertyImagesCollectionName);
        }

        public async Task<IReadOnlyList<PropertyImage>> GetByPropertyIdAsync(string idProperty)
        {
            var filter = Builders<PropertyImage>.Filter.Eq(pi => pi.IdProperty, idProperty);
            var result = await _collection.Find(filter).ToListAsync();
            return result;
        }
    }
}
