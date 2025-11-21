using Microsoft.Extensions.Options;
using Million.RealEstate.Api.Configuration;
using Million.RealEstate.Api.Domain;
using MongoDB.Driver;

namespace Million.RealEstate.Api.Repositories
{
    public class OwnerRepository : IOwnerRepository
    {
        private readonly IMongoCollection<Owner> _collection;

        public OwnerRepository(IOptions<MongoSettings> mongoOptions)
        {
            var settings = mongoOptions.Value;
            var client = new MongoClient(settings.ConnectionString);
            var database = client.GetDatabase(settings.DatabaseName);

            _collection = database.GetCollection<Owner>(settings.OwnersCollectionName);
        }

        public async Task<IReadOnlyList<Owner>> GetAllAsync()
        {
            var result = await _collection.Find(FilterDefinition<Owner>.Empty).ToListAsync();
            return result;
        }

        public async Task<Owner?> GetByIdAsync(string idOwner)
        {
            var filter = Builders<Owner>.Filter.Eq(o => o.IdOwner, idOwner);
            return await _collection.Find(filter).FirstOrDefaultAsync();
        }
    }
}
