using Million.RealEstate.Api.Domain;
using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Mappers
{
    public static class PropertyImageMapper
    {
        public static PropertyImageDto ToDto(PropertyImage entity)
        {
            return new PropertyImageDto
            {
                IdPropertyImage = entity.IdPropertyImage,
                IdProperty = entity.IdProperty,
                File = entity.File,
                Enabled = entity.Enabled
            };
        }
    }
}
