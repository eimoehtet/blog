class Category < ApplicationRecord
  has_many :article_categories
  has_many :articles, through: :article_categories

  def as_json(options = {})
    # exclude :created_at and :updated_at from category
    super(options.merge(except: [:created_at, :updated_at]))
  end
end
