using Million.RealEstate.Api.Domain;

namespace Million.RealEstate.Api.Repositories
{
    public interface IOwnerRepository
    {
        Task<IReadOnlyList<Owner>> GetAllAsync();
        Task<Owner?> GetByIdAsync(string idOwner);
    }
}
