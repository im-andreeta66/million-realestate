using Million.RealEstate.Api.Dtos;
using Million.RealEstate.Api.Mappers;
using Million.RealEstate.Api.Repositories;

namespace Million.RealEstate.Api.Services
{
    public class OwnerService : IOwnerService
    {
        private readonly IOwnerRepository _repository;

        public OwnerService(IOwnerRepository repository)
        {
            _repository = repository;
        }

        public async Task<IReadOnlyList<OwnerDto>> GetAllAsync()
        {
            var owners = await _repository.GetAllAsync();
            return owners.Select(OwnerMapper.ToDto).ToList();
        }

        public async Task<OwnerDto?> GetByIdAsync(string idOwner)
        {
            var owner = await _repository.GetByIdAsync(idOwner);
            return owner is null ? null : OwnerMapper.ToDto(owner);
        }
    }
}
