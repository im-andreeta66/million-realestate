using Million.RealEstate.Api.Domain;
using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Mappers
{
    public static class PropertyMapper
    {
        public static PropertyDto ToDto(Property model)
        {
            return new PropertyDto
            {
                Id = model.Id,
                IdOwner = model.IdOwner,
                Name = model.Name,
                Address = model.Address,
                Price = model.Price,
                ImageUrl = model.ImageUrl
            };
        }
    }
}
