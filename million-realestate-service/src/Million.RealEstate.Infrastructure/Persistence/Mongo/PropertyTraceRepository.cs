using Microsoft.Extensions.Options;
using Million.RealEstate.Api.Configuration;
using Million.RealEstate.Api.Domain;
using MongoDB.Driver;

namespace Million.RealEstate.Api.Repositories
{
    public class PropertyTraceRepository : IPropertyTraceRepository
    {
        private readonly IMongoCollection<PropertyTrace> _collection;

        public PropertyTraceRepository(IOptions<MongoSettings> mongoOptions)
        {
            var settings = mongoOptions.Value;
            var client = new MongoClient(settings.ConnectionString);
            var database = client.GetDatabase(settings.DatabaseName);

            _collection = database.GetCollection<PropertyTrace>(settings.PropertyTracesCollectionName);
        }

        public async Task<IReadOnlyList<PropertyTrace>> GetByPropertyIdAsync(string idProperty)
        {
            var filter = Builders<PropertyTrace>.Filter.Eq(pt => pt.IdProperty, idProperty);
            var result = await _collection.Find(filter).ToListAsync();
            return result;
        }
    }
}
