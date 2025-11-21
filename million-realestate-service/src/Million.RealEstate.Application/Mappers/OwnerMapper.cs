using Million.RealEstate.Api.Domain;
using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Mappers
{
    public static class OwnerMapper
    {
        public static OwnerDto ToDto(Owner entity)
        {
            return new OwnerDto
            {
                IdOwner = entity.IdOwner,
                Name = entity.Name,
                Address = entity.Address,
                Photo = entity.Photo,
                Birthday = entity.Birthday
            };
        }
    }
}
