using Million.RealEstate.Api.Domain;

namespace Million.RealEstate.Api.Repositories
{
    public interface IPropertyTraceRepository
    {
        Task<IReadOnlyList<PropertyTrace>> GetByPropertyIdAsync(string idProperty);
    }
}
