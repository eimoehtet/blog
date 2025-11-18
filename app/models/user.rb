class User < ApplicationRecord
  has_secure_password
  has_many :articles, dependent: :destroy

  enum role: { regular: 0, admin: 1 }

  validates :name, presence: true
  validates :email, presence: true, uniqueness: true
end
